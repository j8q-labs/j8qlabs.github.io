vLLM 0.34 shipped on 16 November and the cache block size grew from 16 to 64 tokens. If shorter prompts aren't caching anymore, try setting --block-size 16 explicitly.

The cache size grew as well. vLLM used to leave about 8% of GPU memory unused as a safety margin. That memory now goes to the cache.

To learn more about why prompt caching saves GPU-hours, or to track how often application teams are hitting the cache, check out the deep dive here.

https://j8q.dev/p/prompt-caching-self-hosted-llms/

Did your cache hit rate move after upgrading to 0.34? Curious what your before and after numbers look like.