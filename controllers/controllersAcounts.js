import accounts from '../data/staticData.js';

export function getCuentasHandler(req, res) {
  const qParametros = req.query.queryParam;
  if (!qParametros) {
    return res.json({
         count: accounts.length,
         data: accounts 
        });
  }

  const qMinisculas = String(qParametros).toLowerCase();

  const Encontrados = accounts.filter(acc => {
    if (acc._id === qParametros) return true;
    if (acc.client.toLowerCase().includes(qMinisculas)) return true;
    if (acc.gender.toLowerCase() === qMinisculas) return true;
    return false;
  });

  if (Encontrados.length === 0) 
    return res.json({ 
        finded: false 
    });
  if (Encontrados.length === 1) 
    return res.json({ 
        finded: true, 
        account: Encontrados[0] 
    });
    
  return res.json({ 
    finded: true, 
    data: Encontrados 
});
}

export function getCuentasById(req, res) {

  return res.json({
    finded: accounts.some(acc => acc._id === req.params.id),
    account: accounts.find(acc => acc._id === req.params.id)
});
}

export function getBalanceActivo(req, res) {
  const Encontrados = accounts.filter(acc => acc.isActive === true);

  if (Encontrados.length === 0) 
    return res.json({ 
            finded: false 
          });

  return res.json({
    finded: true,
    accountBalance: Encontrados.reduce((sum, acc) => {
      const numLimpio = Number(String(acc.balance).replace(/[^0-9.-]+/g, '')) || 0;
      return sum + numLimpio;
    }, 0),
  });
}
