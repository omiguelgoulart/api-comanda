import express from 'express';
import itemComandaRoutes from './routes/itemComanda';
import comandaRoutes from './routes/comanda';
import pedidoRoutes from './routes/pedido';
import cors from 'cors';


const app = express();


app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
  res.json({ message: 'API comandas!' });
});

app.use('/itens', itemComandaRoutes);
app.use('/comandas', comandaRoutes);
app.use('/pedidos', pedidoRoutes);

const PORT = process.env.PORT || 3003;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});