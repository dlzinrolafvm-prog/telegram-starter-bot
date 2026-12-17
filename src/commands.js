
import { InlineKeyboard } from "grammy"
import fs from "node:fs"

const FILE = "./subscribers.json"

function loadUsers() {
  try {
    return new Set(JSON.parse(fs.readFileSync(FILE, "utf8")))
  } catch {
    return new Set()
  }
}

const users = loadUsers()

function saveUsers() {
  fs.writeFileSync(FILE, JSON.stringify([...users]))
}

export function registerCommands(bot) {
  bot.command("start", (ctx) =>
    ctx.reply(
      "Bem-vindo à CC Full! 🔥\n\nPara receber promoções, envia /subscribe.\nPara cancelar, envia /stop."
    )
  )

  bot.command("subscribe", async (ctx) => {
    users.add(ctx.chat.id)
    saveUsers()
    await ctx.reply("Inscrição concluída! 🔥 Vais receber as promoções.")
  })

  bot.command("stop", async (ctx) => {
    users.delete(ctx.chat.id)
    saveUsers()
    await ctx.reply("Inscrição cancelada. Já não receberás promoções.")
  })

  bot.command("help", (ctx) =>
    ctx.reply("/start - Iniciar\n/subscribe - Receber promoções\n/stop - Cancelar\n/ping - Testar bot\n/id - Ver ID")
  )

  bot.command("ping", (ctx) => ctx.reply("pong"))

  bot.command("id", (ctx) =>
    ctx.reply(`Chat id: ${ctx.chat.id}\nYour id: ${ctx.from?.id ?? "unknown"}`)
  )

  bot.callbackQuery("ping", (ctx) =>
    ctx.answerCallbackQuery({ text: "pong" })
  )

  bot.on("message:text", (ctx) => ctx.reply(ctx.message.text))
}

// Envio automático a cada 30 minutos
export function startPromotions(bot) {
  const send = async () => {
    for (const id of users) {
      try {
        await bot.api.sendMessage(
          id,
          "🔥 CC FULL 🔥\n\nTemos novidades e promoções!\nEnvia mensagem para saber mais."
        )
      } catch (error) {
        console.error("Erro ao enviar promoção:", error)
      }
    }
  }

  setInterval(send, 30 * 60 * 1000)
}
