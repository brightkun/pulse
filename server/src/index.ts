import createApi from "./createApi";

const app = createApi();
const port = Number(process.env.PORT) || 5100;

app.listen(port, () => {
  console.log(`Сервер запущен: http://localhost:${port}`);
});
