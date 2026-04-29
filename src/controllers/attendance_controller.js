const Attendance = require('../models/attendance')
const Patient = require('../models/patient')

exports.index = async (req, res) => {
  try {
    const queue = await Attendance.findAll({
      where: {
        status: 'AGUARDANDO'
      },
      include: Patient,
      order: [
        ['prioridade', 'ASC'],
        ['timestampEntrada', 'ASC']
      ]
    })

    res.json(queue)

  } catch (error) {
    res.status(400).json({
      error: error.message
    })
  }
}

exports.show = async (req, res) => {
  try {
    const attendance = await Attendance.findByPk(req.params.id, {
      include: Patient
    })

    if (!attendance) {
      return res.status(404).json({
        error: 'Atendimento não encontrado'
      })
    }

    res.json(attendance)

  } catch (error) {
    res.status(400).json({
      error: error.message
    })
  }
}

exports.create = async (req, res) => {
  try {
    const { prioridade } = req.body

    if (prioridade < 1 || prioridade > 5) {
      return res.status(400).json({
        error: 'Prioridade inválida'
      })
    }

    const attendance = await Attendance.create(req.body)

    res.json(attendance)

  } catch (error) {
    res.status(400).json({
      error: error.message
    })
  }
}

exports.next = async (req, res) => {
  try {
    const nextPatient = await Attendance.findOne({
      where: {
        status: 'AGUARDANDO'
      },
      order: [
        ['prioridade', 'ASC'],
        ['timestampEntrada', 'ASC']
      ]
    })

    if (!nextPatient) {
      return res.status(404).json({
        error: 'Fila vazia'
      })
    }

    nextPatient.status = 'EM_ATENDIMENTO'
    await nextPatient.save()

    res.json(nextPatient)

  } catch (error) {
    res.status(400).json({
      error: error.message
    })
  }
}

exports.finish = async (req, res) => {
  try {
    const attendance = await Attendance.findByPk(req.params.id)

    if (!attendance) {
      return res.status(404).json({
        error: 'Atendimento não encontrado'
      })
    }

    attendance.status = 'FINALIZADO'
    await attendance.save()

    res.json(attendance)

  } catch (error) {
    res.status(400).json({
      error: error.message
    })
  }
}

exports.history = async (req, res) => {
  try {
    const history = await Attendance.findAll({
      where: {
        status: 'FINALIZADO'
      },
      include: Patient,
      order: [
        ['updatedAt', 'DESC']
      ]
    })

    res.json(history)

  } catch (error) {
    res.status(400).json({
      error: error.message
    })
  }
}