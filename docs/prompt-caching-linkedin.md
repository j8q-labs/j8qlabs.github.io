How many GPU-hours does prompt-caching save your team each month? Do platform dashboards track the GPU-hours your platform decisions save?

For example, a routine upgrade to v0.34 of vLLM (the open-source inference engine), released 16 November, would increase the cache block size from 16 to 64. Bigger blocks make the cache cheaper to manage and faster to read, but short prompts hit the cache less frequently. When prompts miss the cache, your GPUs redo work they used to skip. Learn more in our deep dive here in the comments.

Two questions for your platform team: Do we track cache hit rates? How do hit rates fluctuate month to month?

J8Q Labs helps business leaders run AI in-house: platforms, data, agents and compliance. Have questions about running AI on your own infrastructure? Ask in the comments and we'll answer in a post.