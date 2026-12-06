vLLM 0.34 shipped on 16 November and changed how prompt caching behaves. Cache blocks grew from 16 tokens to 64, and vLLM caches only full blocks, so a short shared system prompt may have stopped caching after the upgrade. The cache itself got bigger, which helps.

Most self-hosted LLM platforms already cache prompts. Few can say what it saves, or who can see the cache.

vLLM turns prefix caching on by default. When a request starts with the same tokens as an earlier one, the GPU skips re-reading them. For agents, which resend their whole context on every step, that is most of the work.

Three things decide whether it pays off on your platform:

1. Prompt order. A timestamp in the first line makes everything after it uncacheable. Static content first, dynamic content last.
2. Routing. Each vLLM replica keeps its own cache, so round-robin load balancing throws hits away.
3. Measurement. Hit rate isn't the number for leadership. Replay a week of traffic with the cache on and off, and report requests per GPU-hour within your latency target.

In a regulated company there's a fourth: one vLLM server doesn't isolate tenants. A secret salt per team closes the timing leak between teams, but only a dedicated instance keeps sensitive prompts out of a shared server's memory.

Our deep dive works through each of these with vLLM and Gemma 3 27B, with every source: https://j8q.dev/p/prompt-caching-self-hosted-llms/

If you run a self-hosted LLM platform: what was your cache hit rate before and after 0.34, and do your teams share one cache? Reply, and we'll tell you the first change we'd make.
