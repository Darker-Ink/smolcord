# Benchmarks

Packets per second each library processes on a single shard, measured from the first to the last dispatch.
`mock/` is a fake Discord over TLS (REST discovery plus gateway) that sends every frame pre-encoded and pre-compressed,
so the server costs next to nothing. Every library connects to it the same way it would connect to Discord.

- Guilds are mid sized (50 channels, 30 roles, 100 members, 20 emojis, ~90 KB of JSON). Messages have a member, a mention and an embed.
- discord.js, eris and detritus build their structures and cache, smolcord's client caches raw objects, smolcord's shard and
  tiny-discord do no processing at all. `n/a` means the library doesn't support that encoding or compression.
- Median of 3 runs, Node 26.13 and Bun 1.4.5 on the same 4 core machine.

| guilds    | discord.js | eris  | detritus | tiny-discord | smolcord shard (node) | smolcord (node) | smolcord emit-first (node) | smolcord shard (bun) | smolcord (bun) |
| --------- | ---------- | ----- | -------- | ------------ | --------------------- | --------------- | -------------------------- | -------------------- | -------------- |
| json      | 1,153      | 1,248 | 599      | 3,810        | 4,095                 | 1,828           | 1,843                      | 3,578                | 2,649          |
| json+zlib | 1,013      | 1,378 | 561      | 4,633        | 4,995                 | 2,162           | 2,208                      | 5,094                | 3,108          |
| json+zstd | n/a        | n/a   | n/a      | n/a          | 5,288                 | 2,478           | 2,268                      | 5,262                | 3,374          |
| etf       | n/a        | 663   | 409      | 1,090        | 1,858                 | 1,197           | 1,211                      | 1,657                | 1,525          |
| etf+zlib  | n/a        | 725   | 388      | 1,077        | 2,182                 | 1,355           | 1,278                      | 2,488                | 1,844          |
| etf+zstd  | n/a        | n/a   | n/a      | n/a          | 2,115                 | 1,345           | 1,303                      | 2,477                | 1,791          |

| messages  | discord.js | eris   | detritus | tiny-discord | smolcord shard (node) | smolcord (node) | smolcord emit-first (node) | smolcord shard (bun) | smolcord (bun) |
| --------- | ---------- | ------ | -------- | ------------ | --------------------- | --------------- | -------------------------- | -------------------- | -------------- |
| json      | 62,229     | 91,793 | 24,908   | 188,520      | 203,481               | 194,307         | 178,358                    | 234,314              | 219,162        |
| json+zlib | 66,124     | 87,635 | 8,723    | 210,958      | 232,733               | 232,244         | 233,923                    | 201,767              | 213,100        |
| json+zstd | n/a        | n/a    | n/a      | n/a          | 233,778               | 239,170         | 242,028                    | 273,936              | 270,678        |
| etf       | n/a        | 45,741 | 21,856   | 81,480       | 119,987               | 111,860         | 114,758                    | 102,817              | 104,836        |
| etf+zlib  | n/a        | 43,580 | 7,411    | 72,736       | 137,749               | 123,268         | 114,443                    | 137,921              | 131,891        |
| etf+zstd  | n/a        | n/a    | n/a      | n/a          | 137,303               | 128,176         | 126,677                    | 128,204              | 119,453        |

## Same work as tiny-discord

tiny-discord parses and emits, nothing else. smolcord's client does the same with `cache: false`, the difference in the main
table is the cache. Median of 5 runs, the machine varies by about 10% between runs.

| node               | tiny-discord | smolcord cache off | smolcord shard | smolcord default cache |
| ------------------ | ------------ | ------------------ | -------------- | ---------------------- |
| guilds json        | 3,615        | 3,528              | 3,810          | 1,750                  |
| guilds json+zlib   | 4,155        | 4,324              | 4,741          | 2,025                  |
| messages json      | 189,347      | 189,468            | 193,936        | 170,438                |
| messages json+zlib | 212,762      | 204,880            | 228,059        | 210,161                |

## Memory

Heap still alive after 3000 guilds (json+zlib) and a full garbage collection, with guilds per second from a separate run.
smolcord caches guilds, channels and roles by default, `minimal` also keeps only the fields an anti-nuke bot checks
(`fields` on each resource), `full` caches everything.

|                            | heap   | guilds/s |
| -------------------------- | ------ | -------- |
| discord.js                 | 530 MB | 1,013    |
| eris                       | 375 MB | 1,378    |
| smolcord full cache (node) | 342 MB | 2,356    |
| smolcord default (node)    | 132 MB | 3,591    |
| smolcord default (bun)     | 100 MB | 4,336    |
| smolcord minimal (node)    | 84 MB  | 3,335    |
| smolcord no cache (node)   | 14 MB  | 4,723    |
| tiny-discord               | 10 MB  | 4,903    |

Run it with `MEASURE=heap`. Stores can also expire entries with `ttl`, so what isn't used stops taking memory.

## Dropping events nobody wants

Discord always starts a dispatch with `{"t":"NAME","s":1,"op":0,`, so with JSON the client reads the event name and sequence
straight from the bytes and drops events nothing listens to or caches without parsing them. A bot ignoring a message flood,
like an anti-nuke bot during a raid (`smolcord-skip`):

| messages  | smolcord listening (node) | smolcord ignoring (node) | smolcord listening (bun) | smolcord ignoring (bun) |
| --------- | ------------------------- | ------------------------ | ------------------------ | ----------------------- |
| json      | 192,956                   | 457,434                  | 194,468                  | 383,594                 |
| json+zlib | 189,916                   | 1,008,715                | 191,893                  | 497,842                 |
| json+zstd | 228,477                   | 1,173,880                | 216,287                  | 647,573                 |

Install the comparison libraries and run it with:

```bash
npm install
```

```bash
NODE_BINARY=$(which node) bun run.ts guilds,messages
```

The mock server listens on `127.0.0.1:443` with a self-signed certificate in `.certs/`:

```bash
mkdir -p .certs && openssl req -x509 -newkey rsa:2048 -nodes -keyout .certs/key.pem -out .certs/cert.pem -days 365 -subj "/CN=127.0.0.1" -addext "subjectAltName=IP:127.0.0.1"
```

`bun size.ts` compares package, bundle and install sizes, see `size.md`.
