// In-memory store (replace with a real DB in production)
let items = [
  { id: '1', name: 'Widget A', price: 9.99 },
  { id: '2', name: 'Widget B', price: 19.99 },
];

exports.getAll = (req, res) => {
  res.json({ success: true, data: items, count: items.length });
};

exports.getOne = (req, res, next) => {
  const item = items.find(i => i.id === req.params.id);
  if (!item) {
    const err = new Error('Item not found');
    err.status = 404;
    return next(err);
  }
  res.json({ success: true, data: item });
};

exports.create = (req, res) => {
  const { name, price } = req.body;
  if (!name || price === undefined) {
    return res.status(400).json({ success: false, error: { message: 'name and price are required' } });
  }
  const newItem = { id: String(Date.now()), name, price: parseFloat(price) };
  items.push(newItem);
  res.status(201).json({ success: true, data: newItem });
};

exports.update = (req, res, next) => {
  const idx = items.findIndex(i => i.id === req.params.id);
  if (idx === -1) {
    const err = new Error('Item not found');
    err.status = 404;
    return next(err);
  }
  items[idx] = { ...items[idx], ...req.body, id: items[idx].id };
  res.json({ success: true, data: items[idx] });
};

exports.remove = (req, res, next) => {
  const idx = items.findIndex(i => i.id === req.params.id);
  if (idx === -1) {
    const err = new Error('Item not found');
    err.status = 404;
    return next(err);
  }
  const removed = items.splice(idx, 1)[0];
  res.json({ success: true, data: removed });
};
