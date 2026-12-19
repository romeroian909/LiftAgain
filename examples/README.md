# Workout volume and personal bests

These standalone JavaScript examples use fictional sets from the [LiftAgain demo](https://liftagain.app/about#demo). They illustrate two calculations independently of the private application.

Run the [tests](lifting.test.mjs) from the repository root with Node.js 22 or newer. No packages are required.

```sh
node --test examples/lifting.test.mjs
```

## Which set was the heaviest?

```js
import { workoutVolume, heaviestSet } from './examples/lifting.mjs';

const cableRows = [
  { weight: 70, reps: 10 },
  { weight: 80, reps: 8 },
  { weight: 90, reps: 6 },
];

workoutVolume(cableRows); // 1,880 lb
heaviestSet(cableRows);   // { weight: 90, reps: 6 }
```

The first set contributes the most volume (700 lb). The third wins the weight record (90 lb).

- **Volume** adds weight × reps across completed sets. Use one unit throughout and count only added weight for bodyweight movements.
- **Personal best** compares sets of the same exercise in chronological order. Higher weight wins, then more reps. Exact ties keep the earlier set.
- **Empty history** gives zero volume and no record (`null`). Invalid weights or rep counts raise a `RangeError`.

[Both functions](lifting.mjs) make one pass over the input and use constant extra space. The record refers to the original set, so a caller can still display its date.
