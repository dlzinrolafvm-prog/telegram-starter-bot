
import { InlineKeyboard, InputFile } from "grammy"

export function registerCommands(bot) {
  bot.command("start", (ctx) =>
    ctx.reply(`Olá! Sou o bot CC FULL. Estou online!`)
  )

  bot.command("help", (ctx) =>
    ctx.reply("/start - Iniciar\n/ping - Testar bot\n/id - Ver ID")
  )

  bot.command("ping", (ctx) => ctx.reply("pong"))

  bot.command("id", (ctx) =>
    ctx.reply(`Chat id: ${ctx.chat.id}\nYour id: ${ctx.from?.id ?? "unknown"}`)
  )

  const mensagem = "🔥 CC FULL: QUEM TIVER INTERESSADO CHAME OS ADMS NO PRIVADO 🔥"

  setInterval(async () => {
    try {
      const foto = new InputFile("./b57e0f8a-ed8b-40c6-94a1-0a4b8b7e9311.png")

      await bot.api.sendPhoto(
        process.env.TELEGRAM_GROUP_ID,
        foto,
        { caption: mensagem }
      )

      console.log("Foto enviada com sucesso!")
    } catch (error) {
      console.error("Erro ao enviar foto:", error)
    }
  }, 10 * 60 * 1000)
}
