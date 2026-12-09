import * as THREE from 'three';

// The segment map is often compressed. Compare neighbouring colours with a tolerance.
export function objectLabels(seg, mask, w, h) {
  const n = w * h, labels = new Int32Array(n), queue = new Int32Array(n);
  let id = 0;
  const active = p => mask ? mask[p] : Math.max(seg[4*p], seg[4*p+1], seg[4*p+2]) > 40;
  for (let start = 0; start < n; start++) {
    if (labels[start] || !active(start)) continue;
    const tag = ++id;
    let end = 1;
    labels[start] = tag; queue[0] = start;
    function visit(p) {
      if (labels[p] || !active(p)) return;
      if (seg && [0,1,2].some(c => Math.abs(seg[4*p+c] - seg[4*start+c]) > 65)) return;
      labels[p] = tag; queue[end++] = p;
    }
    for (let j = 0; j < end; j++) {
      const p = queue[j];
      if (p % w) visit(p-1);
      if (p % w < w-1) visit(p+1);
      if (p >= w) visit(p-w);
      if (p+w < n) visit(p+w);
    }
    if (end < Math.max(16, n * 0.0001)) {
      for (let j = 0; j < end; j++) labels[queue[j]] = -1;
    }
  }
  return labels;
}

export function partition(layer, labels, pixelIndex, width, height) {
  const groups = new Map(), ids = new Int32Array(layer.count);
  for (let p = 0; p < labels.length; p++) {
    const i = pixelIndex[p];
    if (i < 0) continue;
    const id = Math.max(0, labels[p]);
    ids[i] = id;
    if (!groups.has(id)) groups.set(id, { vertices: [], faces: [], x: 0, y: 0 });
    const group = groups.get(id);
    group.vertices.push(i); group.x += p % width; group.y += Math.floor(p / width);
  }
  const indices = layer.surface.geometry.index.array;
  for (let t = 0; t < indices.length; t += 3) {
    const [a,b,c] = [indices[t], indices[t+1], indices[t+2]];
    if (ids[a] === ids[b] && ids[a] === ids[c]) groups.get(ids[a]).faces.push(a,b,c);
  }
  const parts = [];
  for (const [id, group] of groups) {
    const geo = new THREE.BufferGeometry();
    const local = new Map(group.vertices.map((v,i) => [v,i]));
    for (const [name, attr] of Object.entries(layer.surface.geometry.attributes)) {
      const size = attr.itemSize, values = new attr.array.constructor(group.vertices.length * size);
      group.vertices.forEach((v,i) => {
        for (let k=0; k<size; k++) values[i*size+k] = attr.array[v*size+k];
      });
      geo.setAttribute(name, new THREE.BufferAttribute(values, size, attr.normalized));
    }
    const dots = new THREE.BufferGeometry();
    for (const [name, attr] of Object.entries(geo.attributes)) dots.setAttribute(name, attr);
    geo.setIndex(group.faces.map(v => local.get(v)));
    const surface = new THREE.Mesh(geo, layer.surface.material);
    const points = new THREE.Points(dots, layer.points.material);
    const pivot = new THREE.Group();
    geo.computeBoundingBox();
    geo.boundingBox.getCenter(pivot.position);
    surface.position.copy(pivot.position).negate(); points.position.copy(surface.position);
    pivot.add(surface, points);
    const count = group.vertices.length;
    parts.push({surface, points, pivot, count, tris: group.faces.length/3, editable: !!id,
      origin: pivot.position.clone(), x: group.x/count/width, y: group.y/count/height});
  }
  layer.surface.geometry.dispose(); layer.points.geometry.dispose();
  return parts;
}
