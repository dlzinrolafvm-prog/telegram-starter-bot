import fs from "node:fs"

const SUBSCRIBERS_FILE = "./subscribers.json"
const PROMO_INTERVAL = 30 * 60 * 1000
const GROUP_CHAT_ID = -5517336589

const PROMO_MESSAGE = `🔥 CC FULL 🔥

Temos novidades e promoções!

👉 Entra no nosso grupo:
https://t.me/+WfPZDXnNLdw1YWZk`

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
    if (ctx.chat.type !== "private") {
      return ctx.reply("Para receber promoções privadas, envia /subscribe numa conversa privada com o bot.")
    }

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
    const destinations = [...new Set([GROUP_CHAT_ID, ...loadSubscribers()])]

    for (const chatId of destinations) {
      try {
        await bot.api.sendMessage(chatId, PROMO_MESSAGE)
        console.log(`[promo] enviada para ${chatId}`)
      } catch (error) {
        console.error(`[promo] erro ao enviar para ${chatId}:`, error)
      }
    }
  }, PROMO_INTERVAL)
}
