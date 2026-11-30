# Fernquay Music Hall (demo organizer site)

A made-up concert hall that publishes each event's face values, fees, per-buyer limit and resale cap in one public file, [resale-terms.json](resale-terms.json), and shares a price check with every agent site through its action bridge.

Part of **Face Value**, an entry to the Open Agentic Web Challenge. Start at the checker: https://namkg-blip.github.io/face-value/ and its source: https://github.com/namkg-blip/face-value

- Site: https://fv-demo-hall.github.io/
- Agent network: https://fv-demo-hall.github.io/fernquay_music_hall
- Shared reads (bridge, every site): `get_hall_state`, `get_resale_terms`, `check_resale_price`

Everything here is made up: no real venue, event, price or ticket. The `runtime/` folder is Cognizant AI Lab's browser runtime from https://github.com/cognizant-ai-labs/agentic-web, unchanged, under the Apache License 2.0 (LICENSE). The rest is under the same license.
