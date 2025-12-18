const express = require('express');
const router = express.Router();
const { MMSSimulator } = require('../services/QueueSystem');
const { Simulation, Probability } = require('../models');

router.get('/', (req, res) => res.render('home'));
router.get('/input', (req, res) => res.render('input'));

router.post('/result', async (req, res) => {
  try {
    const { lambda, mu, servers } = req.body;
    const sim = new MMSSimulator(+lambda, +mu, +servers);
    const result = sim.calculate();

    const simDB = await Simulation.create({
      lambda, mu, servers,
      L: result.L, W: result.W, Lq: result.Lq, Wq: result.Wq
    });

    for (const p of result.pn) {
      await Probability.create({
        n: p.n,
        value: p.probability,
        SimulationId: simDB.id
      });
    }

    res.render('result', { result });
  } catch (err) {
    res.send(err.message);
  }
});

module.exports = router;
