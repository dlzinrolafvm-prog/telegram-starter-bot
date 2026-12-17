
export function registerCommands(bot) {
  const mensagem = "🔥 CC FULL: QUEM TIVER INTERESSADO CHAME OS ADMS NO PRIVADO 🔥";

  const foto = "./b57e0f8a-ed8b-40c6-94a1-0a4b8b7e9311.png";

  setInterval(async () => {
    try {
      await bot.api.sendPhoto(
        process.env.TELEGRAM_GROUP_ID,
        foto,
        { caption: mensagem }
      );

      console.log("Foto automática enviada!");
    } catch (error) {
      console.error("Erro ao enviar foto:", error.message);
    }
  }, 10 * 60 * 1000);
}
