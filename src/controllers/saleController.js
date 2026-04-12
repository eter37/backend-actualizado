const { Sale, SaleDetail, Product } = require('../models');

const getAll = async (req, res) => {
  try {
    const sales = await Sale.findAll({ include: [SaleDetail] });
    res.json(sales);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getById = async (req, res) => {
  try {
    const sale = await Sale.findByPk(req.params.id, { include: [SaleDetail] });
    if (!sale) return res.status(404).json({ error: 'Venta no encontrada' });
    res.json(sale);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const create = async (req, res) => {
  try {
    const { userId, details } = req.body;
    let total = 0;

    const sale = await Sale.create({ userId, total: 0 });

    for (const detail of details) {
      const product = await Product.findByPk(detail.productId);
      if (!product) return res.status(404).json({ error: `Producto ${detail.productId} no encontrado` });
      const subtotal = product.price * detail.quantity;
      total += subtotal;
      await SaleDetail.create({
        saleId: sale.id,
        productId: detail.productId,
        quantity: detail.quantity,
        price: product.price,
      });
    }

    await sale.update({ total });
    res.status(201).json(sale);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const update = async (req, res) => {
  try {
    const sale = await Sale.findByPk(req.params.id);
    if (!sale) return res.status(404).json({ error: 'Venta no encontrada' });
    await sale.update(req.body);
    res.json(sale);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const sale = await Sale.findByPk(req.params.id);
    if (!sale) return res.status(404).json({ error: 'Venta no encontrada' });
    await sale.destroy();
    res.json({ message: 'Venta eliminada' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { getAll, getById, create, update, remove };