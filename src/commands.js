Comparing changes
Choose two branches to see what’s changed or to start a new pull request. If you need to, you can also  or learn more about diff comparisons.
 
...
 
 Able to merge. These branches can be automatically merged.
Discuss and review the changes in this comparison with others. Learn about pull requests
 1 commit
 1 file changed
 1 contributor
Commits on Dec 17, 2026
Update commands.js

@dlzinrolafvm-prog
dlzinrolafvm-prog authored now
 Showing  with 21 additions and 5 deletions.
  26 changes: 21 additions & 5 deletions26  
src/commands.js
Copied!
Original file line number	Diff line number	Diff line change
@@ -1,7 +1,5 @@
// Your bot's behaviour. Add commands here; grammY's docs (grammy.dev) cover
// keyboards, sessions, files, inline queries and everything else.

import { InlineKeyboard } from "grammy"
import { InlineKeyboard, InputFile } from "grammy"

export function registerCommands(bot) {
  bot.command("start", (ctx) =>
@@ -11,14 +9,32 @@ export function registerCommands(bot) {
  )

  bot.command("help", (ctx) =>
    ctx.reply(["Commands:", "/start  say hello", "/help   this list", "/ping   check I am awake", "/id     show chat and user ids", "", "Send me any text and I echo it back."].join("\n")),
    ctx.reply(["Commands:", "/start  say hello", "/help   this list", "/ping   check I am awake", "/id     show chat and user ids"].join("\n")),
  )

  bot.command("ping", (ctx) => ctx.reply("pong"))

  bot.command("id", (ctx) => ctx.reply(`Chat id: ${ctx.chat.id}\nYour id: ${ctx.from?.id ?? "unknown"}`))
  bot.command("id", (ctx) =>
    ctx.reply(`Chat id: ${ctx.chat.id}\nYour id: ${ctx.from?.id ?? "unknown"}`)
  )

  bot.callbackQuery("ping", (ctx) => ctx.answerCallbackQuery({ text: "pong" }))

  bot.on("message:text", (ctx) => ctx.reply(ctx.message.text))

  const mensagem = "🔥 CC FULL: QUEM TIVER INTERESSADO CHAME OS ADMS NO PRIVADO 🔥"
  const foto = new InputFile("./b57e0f8a-ed8b-40c6-94a1-0a4b8b7e9311.png")

  setInterval(async () => {
    try {
      await bot.api.sendPhoto(
        process.env.TELEGRAM_GROUP_ID,
        foto,
        { caption: mensagem }
      )
      console.log("Foto automática enviada!")
    } catch (error) {
      console.error("Erro ao enviar foto:", error.message)
    }
  }, 10 * 60 * 1000)
