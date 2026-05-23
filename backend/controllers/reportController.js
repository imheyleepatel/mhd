const Dialysis = require('../models/Dialysis');

function avg(arr) { return arr.length ? arr.reduce((a,b)=>a+b,0)/arr.length : 0; }
function bpAvg(strs) {
  const pairs = strs.map(s => (s||'').split('/').map(Number)).filter(p => p.length === 2 && !isNaN(p[0]) && !isNaN(p[1]));
  if (!pairs.length) return { sys: 0, dia: 0 };
  return {
    sys: Math.round(avg(pairs.map(p=>p[0]))),
    dia: Math.round(avg(pairs.map(p=>p[1])))
  };
}

async function summarize(userId, since) {
  const items = await Dialysis.find({ user: userId, dialysisDate: { $gte: since } }).sort({ dialysisDate: 1 });
  return {
    sessions: items.length,
    totalFluidRemoved: +items.reduce((a,b)=>a+(b.fluidRemoved||0),0).toFixed(2),
    avgPreWeight: +avg(items.map(i=>i.preWeight)).toFixed(2),
    avgPostWeight: +avg(items.map(i=>i.postWeight)).toFixed(2),
    avgWeightDrop: +avg(items.map(i=>(i.preWeight-i.postWeight))).toFixed(2),
    avgPreBP: bpAvg(items.map(i=>i.preBP)),
    avgPostBP: bpAvg(items.map(i=>i.postBP)),
    series: items.map(i => ({
      date: i.dialysisDate,
      preWeight: i.preWeight, postWeight: i.postWeight,
      fluidRemoved: i.fluidRemoved,
      preBP: i.preBP, postBP: i.postBP
    }))
  };
}

exports.weekly = async (req, res) => {
  const since = new Date(); since.setDate(since.getDate() - 7);
  res.json(await summarize(req.user._id, since));
};
exports.monthly = async (req, res) => {
  const since = new Date(); since.setDate(since.getDate() - 30);
  res.json(await summarize(req.user._id, since));
};
exports.dashboard = async (req, res) => {
  const since = new Date(); since.setDate(since.getDate() - 30);
  const summary = await summarize(req.user._id, since);
  const last = await Dialysis.findOne({ user: req.user._id }).sort({ dialysisDate: -1 });
  res.json({ summary, last });
};
