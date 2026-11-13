# Strategic map topology workbench

This module is deliberately separate from `src/core`. It describes immutable map geometry and route connectivity without inventing game rules.

- `types.ts`: versioned node, edge, start-slot, and map contracts.
- `long-wind.ts`: first mirrored 1v1 topology hypothesis.
- `metrics.ts`: graph connectivity, shortest-path distances, mirror validation, and approach-band counts.
- `metrics.test.ts`: structural and symmetry regression tests.

The route weights are abstract positive units. They are not seconds or gameplay costs. The workbench must not be used to claim that the map is balanced or fun.
