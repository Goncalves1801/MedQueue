const PatientController = require('../controllers/patient_controller')
const AttendanceController = require('../controllers/attendance_controller')

function Routes(app) {
  // CRUD de pacientes
  app.get('/patients/', (req, res) => { PatientController.index(req, res) })
  app.get('/patient/:id', (req, res) => { PatientController.show(req, res) })
  app.post('/patient/', (req, res) => { PatientController.create(req, res) })
  app.put('/patient/:id', (req, res) => { PatientController.update(req, res) })
  app.delete('/patient/:id', (req, res) => { PatientController.delete(req, res) })

  // Fila de atendimento
  app.get('/attendances/', (req, res) => { AttendanceController.index(req, res) })
  app.get('/attendance/:id', (req, res) => { AttendanceController.show(req, res) })
  app.post('/attendance/', (req, res) => { AttendanceController.create(req, res) })

  // chamar próximo paciente
  app.post('/attendance/next', (req, res) => { AttendanceController.next(req, res) })

  // finalizar atendimento
  app.post('/attendance/:id/finish', (req, res) => { AttendanceController.finish(req, res) })

  // histórico do dia
  app.get('/attendance/history/today', (req, res) => { AttendanceController.history(req, res) })
}

module.exports = Routes