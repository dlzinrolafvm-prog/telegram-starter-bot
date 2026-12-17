
import fs from "node:fs"

const SUBSCRIBERS_FILE = "./subscribers.json"
const PROMO_INTERVAL = 30 * 60 * 1000

function loadSubscribers() {
  try {
    return JSON.parse(fs.readFileSync(SUBSCRIBERS_FILE, "utf8"))
  } catch {
    return []
  }
}

function saveSubscribers(ids) {
  fs.writeFileSync(SUBSCRIBERS_FILE, JSON.stringify(ids))
}

export function registerCommands(bot) {
  bot.command("start", async (ctx) => {
    await ctx.reply(
      "🔥 Bem-vindo ao CC FULL! Usa /subscribe para receber promoções. Usa /stop para cancelar."
    )
  })

  bot.command("subscribe", async (ctx) => {
    const ids = loadSubscribers()
    const chatId = ctx.chat.id

    if (!ids.includes(chatId)) {
      ids.push(chatId)
      saveSubscribers(ids)
    }

    await ctx.reply("✅ Inscrição confirmada! Vais receber novidades e promoções.")
  })

  bot.command("stop", async (ctx) => {
    const ids = loadSubscribers().filter(id => id !== ctx.chat.id)
    saveSubscribers(ids)
    await ctx.reply("Inscrição cancelada. Não receberás mais promoções.")
  })

  bot.command("help", (ctx) =>
    ctx.reply("/start - Iniciar\n/subscribe - Receber promoções\n/stop - Cancelar\n/ping - Testar bot")
  )

  bot.command("ping", (ctx) => ctx.reply("pong"))
}

export function startPromotions(bot) {
  setInterval(async () => {
    const ids = loadSubscribers()

    for (const chatId of ids) {
      try {
        await bot.api.sendMessage(
          chatId,
          "🔥 CC FULL 🔥\n\nTemos novidades e promoções!\nEnvia mensagem para saber mais."
        )
      } catch (error) {
        console.error("Erro ao enviar promoção:", error)
      }
    }
  }, PROMO_INTERVAL)
}
