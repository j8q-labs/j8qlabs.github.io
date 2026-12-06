How many GPU-hours does prompt-caching save your team each month? Do your dashboards track the impact of platform decisions on GPU-hours?

For example, a routine upgrade to v0.34 of vLLM (the open-source inference engine), released 16 November, would increase the cache block size from 16 to 64. Bigger blocks make the cache cheaper to manage and faster to read, but short prompts hit the cache less frequently. When prompts miss the cache, your GPUs redo work they used to skip.

Two questions for your platform team: Do we track cache hit rates? How do hit rates fluctuate month to month?

J8Q Labs helps business leaders run AI in-house: platforms, data, agents and compliance. Have questions about running AI on your own infrastructure? Ask in the comments, and J8Q Labs will answer in a post.