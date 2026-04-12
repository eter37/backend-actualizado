const { SaleDetail } = require('../models');

const getAll = async (req, res) => {
  try {
    const details = await SaleDetail.findAll();
    res.json(details);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getById = async (req, res) => {
  try {
    const detail = await SaleDetail.findByPk(req.params.id);
    if (!detail) return res.status(404).json({ error: 'Detalle no encontrado' });
    res.json(detail);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const create = async (req, res) => {
  try {
    const detail = await SaleDetail.create(req.body);
    res.status(201).json(detail);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const update = async (req, res) => {
  try {
    const detail = await SaleDetail.findByPk(req.params.id);
    if (!detail) return res.status(404).json({ error: 'Detalle no encontrado' });
    await detail.update(req.body);
    res.json(detail);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const detail = await SaleDetail.findByPk(req.params.id);
    if (!detail) return res.status(404).json({ error: 'Detalle no encontrado' });
    await detail.destroy();
    res.json({ message: 'Detalle eliminado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { getAll, getById, create, update, remove };