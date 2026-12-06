---
title: Prompt Caching on Self-Hosted LLMs
dek: How does prompt caching save GPUs? How do you measure what it saved? Can one team's prompts leak to another? Does it change the answers?
type: deep-dive
topic: ai-platforms
date: 2026-12-05
covers:
  - title: How the cache works
    text: What attention stores, why the KV cache can outgrow the model, and how vLLM matches cached blocks, with Gemma 3 27B's memory worked through.
  - title: Where caching pays off
    text: Which workloads gain most, what caching never saves, and why round-robin replicas and fractional GPUs lose cache hits.
  - title: Measuring the saving
    text: vLLM's cache counters, a cache-on, cache-off replay of real traffic, and the dashboard a VP reads.
  - title: Offloading the cache
    text: When moving the cache to CPU memory or disk pays, and when it turns prompts into regulated data at rest.
  - title: Keeping teams apart
    text: The timing leak, per-team salts, who can read a shared server's memory, and when a team needs its own instance.
  - title: Answer quality
    text: Why exact prefix caching is lossless, and the three nearby techniques that do change answers.
document:
  title: Prompt Caching on Self-Hosted LLMs
  href: /reports/prompt-caching-self-hosted-llms.pdf
  format: PDF
  cta: Download the deep dive (PDF)
  download: true
---
Large Language Models (LLMs) predict the next token with the Transformer architecture, and what makes Transformers work is a mechanism called "Attention". Attention "heads" compute a key and a value for every token: learned vectors that let later tokens find and weigh the earlier tokens that matter, such as which noun a pronoun refers to. These keys and values are stored in the Key-Value (KV) cache, so the model doesn't recompute them for every new token. The catch is size: the cache grows with every token, and can outgrow the model weights themselves.

![At 128,000 tokens, one conversation's cache can outgrow the 55 GB model itself](/assets/p/prompt-caching-self-hosted-llms/kv-growth.png)

A model handles a request in two steps. It first reads the whole prompt once and stores a key and a value for every token in GPU memory, then writes the answer one token at a time. If a new request begins with the same tokens as an earlier one, the stored work is reused, and only the unseen tokens cost GPU compute. This is prompt caching. Writing the answer costs the same either way, so the saving depends on how much context is read.

There's a good chance your org already has it. API providers (Anthropic, OpenAI, Bedrock etc.) cache prompts on users' behalf, and vLLM, the prevalent open-source inference engine, enables prefix caching (vLLM's term for prompt caching) by default. In this post we assume the inference engine is vLLM to simplify the language; the concepts carry over to other engines. So the question for a self-hosted platform isn't whether to cache. It's whether the setup lets caching pay off, shows what it saves, and keeps teams' data apart.

Paying off depends first on the prompts. The savings scale with how long the shared prefix is, how often it repeats across requests, and how long the inputs are compared with the outputs, so agentic workflows, RAG over repeated documents and multi-turn chats benefit the most. A match must be exact from the first token, which gives application teams one job: keep static content first and dynamic content last. A timestamp at the top of a prompt makes everything after it uncacheable.

![Put the static part first: one changing token at the top makes the rest uncacheable](/assets/p/prompt-caching-self-hosted-llms/prompt-layout.png)

The rest is platform work, and there isn't much of it: prompt caching has few knobs (memory fraction, block size, offload sizes), so it doesn't need tuning team by team. The one trap is scale: caches aren't shared across vLLM instances, so spreading requests round-robin across replicas increases cache misses, which prefix-aware routing fixes. We recommend making in-GPU prefix caching the default, not opt-in. It's lossless, it's already vLLM's default, and per-team salting removes the timing leak between teams.

Showing what caching saves takes one dashboard. vLLM's prefix-cache query and hit counters give the share of prompt tokens served from the cache today, though that share won't hit 100%, because even an unlimited cache won't reuse every prompt. The more useful number is capacity saved: replay a week of real traffic with the cache on and then off, and count requests per GPU-hour within the latency target. The more capacity saved, the further out your next GPU purchase. Next to a per-team hit-rate dashboard, that's all a VP needs to see whether the org is avoiding unnecessary GPU compute.

![One dashboard tells a VP whether caching is freeing GPUs](/assets/p/prompt-caching-self-hosted-llms/dashboard.png)

Caches don't last forever. KV caches are retained on a Least-Recently Used (LRU) basis with no time-to-live (TTL), so on a busy server a long conversation's cache can be evicted between turns, and a pod restart clears it entirely. Offloading the cache to CPU memory, for example with LMCache, holds far more of it and lowers time to first token on multi-turn chats. Persisting it beyond CPU memory, to local disk, NFS or S3, is a different matter. It turns prompts into data at rest, much like caching query results to disk in a multi-tenant engine such as Trino, and encryption, retention, residency and erasure duties then apply.

Keeping teams apart raises a natural question: if GPU memory is shared, could one team's sensitive prompt leak to another? Not through the API: reusing a cached prompt requires knowing the prompt already. However, a team could guess the start of another team's prompt and confirm the guess by how fast the answer starts. Whether that matters is best left to org compliance officers, but it is cheap to close: the gateway assigns each team a secret salt that vLLM mixes into its hashes, so teams never match each other's cache.

![A secret salt per tenant turns every cross-team guess into a miss](/assets/p/prompt-caching-self-hosted-llms/side-channel.png)

The real exposure is access to the server itself. [vLLM's security guide](https://docs.vllm.ai/en/latest/usage/security/#multi-tenant-deployments) states plainly that it doesn't isolate tenants who share a server, so anyone who can reach it, an operator or a compromised pod, could read each team's prompts from memory. [Shadow in the Cache (NDSS 2026)](https://www.ndss-symposium.org/ndss-paper/shadow-in-the-cache-unveiling-and-mitigating-privacy-risks-of-kv-cache-in-llm-inference/) shows that cached keys and values can be turned back into the prompts that produced them. The mitigation is a dedicated vLLM instance, on its own GPU or MIG slice, for sensitive workloads.

![Sensitive teams get their own vLLM instance; the rest can share one](/assets/p/prompt-caching-self-hosted-llms/dedicated-instances.png)

None of this changes the answers. Prompt caching is lossless: reusing stored keys and values is the same computation as redoing it. Three nearby techniques do change answers, and each needs an eval first. Quantizing the KV cache to shrink it can cost some quality; restructuring prompts to move dynamic content later changes the prompt; and semantic or response caching returns a stored answer to a similar question, which could even return one team's answer to another team.

So, what does prompt caching mean for a self-hosted platform? It saves GPUs in proportion to how much context repeats, and a cache-on, cache-off replay measures that saving as capacity. One team's prompts can't be read through the API, and a salt per team closes the timing leak, but only a dedicated instance keeps sensitive prompts out of a shared server's memory. And it doesn't change the answers. Caching is likely already on; what's usually missing is the setup around it:

- Keep in-GPU prefix caching on by default, with a secret salt per team set at the gateway.
- Publish a one-page prompt guide: static content first, dynamic content last.
- Route requests by prefix once you run more than one vLLM replica.
- Report capacity saved, next to a per-team hit-rate dashboard.
- Give sensitive workloads a dedicated instance, and persist caches beyond CPU memory only after a data review.
