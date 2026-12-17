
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
    await ctx.reply("🔥 Bem-vindo ao CC FULL! Usa /subscribe para receber promoções. Usa /stop para cancelar.")
  })

  bot.command("subscribe", async (ctx) => {
    const ids = loadSubscribers()
    const chatId = ctx.chat.id

    if (!ids.includes(chatId)) {
      ids.push(chatId)
      saveSubscribers(ids)
    }

    await ctx.reply("✅ Inscrição confirmada!")
  })

  bot.command("stop", async (ctx) => {
    const ids = loadSubscribers().filter(id => id !== ctx.chat.id)
    saveSubscribers(ids)
    await ctx.reply("Inscrição cancelada.")
  })

  bot.command("help", (ctx) =>
    ctx.reply("/start - Iniciar\n/subscribe - Receber promoções\n/stop - Cancelar\n/ping - Testar bot\n/id - Ver ID")
  )

  bot.command("ping", (ctx) => ctx.reply("pong"))

  bot.command("id", (ctx) =>
    ctx.reply(`Chat id: ${ctx.chat.id}\nYour id: ${ctx.from?.id ?? "unknown"}`)
  )
}

export function startPromotions(bot) {
  setInterval(async () => {
    for (const chatId of loadSubscribers()) {
      try {
        await bot.api.sendMessage(
          chatId,
          "🔥 CC FULL 🔥\n\nTemos novidades e promoções!\n\n👉 Entra no nosso grupo:\nhttps://t.me/+WfPZDXnNLdw1YWZk"
        )
      } catch (error) {
        console.error("Erro ao enviar promoção:", error)
      }
    }
  }, PROMO_INTERVAL)
}
