const candlestickGeometry = '---\ntitle: 3D Candlestick Geometry\nmodule: 21\norder: 2\nconcepts:\n  - BufferGeometry for OHLC bars\n  - $props() for data\n  - BoxGeometry or custom geometry\n---\n\n## Key Concepts\n\n- **BufferGeometry** — Efficient mesh geometry; we build bars from OHLC data\n- **$props()** — Parent passes ohlcv array; child renders bars\n\n## Step 1: Candlestick3D Component\n\nCreate component with `$props() { ohlcv }`. For each candle, create a mesh (box) with position and scale from open/high/low/close.\n\n## Expected Output\n\n- 3D candlestick chart renders\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add 3D candlestick geometry"\n```\n';
export {
  candlestickGeometry as default
};
