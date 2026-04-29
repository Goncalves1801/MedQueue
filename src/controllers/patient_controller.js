const Patient = require('../models/patient');

class PatientController {
  static async index(req, res) {
    const patients = await Patient.findAll({});
    res.status(200).json(patients);
  }

  static async show(req, res) {
    const { id } = req.params;
    const patient = await Patient.findByPk(id);

    res.status(patient == null ? 404 : 200).json(patient || {});
  }

  static async create(req, res) {
    const { nome, cpf, dataNascimento, telefone } = req.body;

    if (!nome) {
      res.status(400).json({ error: 'Nome obrigatório' });
      return;
    }

    try {
      const patient = await Patient.create({
        nome,
        cpf,
        dataNascimento,
        telefone
      });

      await patient.save();

      res.status(200).json(patient);
    } catch (error) {
      res.status(400).json({ error: 'CPF já cadastrado' });
    }
  }

  static async update(req, res) {
    const { id } = req.params;
    const { nome, cpf, dataNascimento, telefone } = req.body;

    let patient = await Patient.findByPk(id);

    if (patient == null) {
      res.status(404).json({});
      return;
    }

    if (nome !== undefined) patient.nome = nome;
    if (cpf !== undefined) patient.cpf = cpf;
    if (dataNascimento !== undefined) patient.dataNascimento = dataNascimento;
    if (telefone !== undefined) patient.telefone = telefone;

    await patient.save();

    res.status(200).json(patient);
  }

  static async delete(req, res) {
    const { id } = req.params;
    let patient = await Patient.findByPk(id);

    if (patient == null) {
      res.status(404).json({});
      return;
    }

    await patient.destroy();

    res.status(200).json({});
  }
}

module.exports = PatientController;