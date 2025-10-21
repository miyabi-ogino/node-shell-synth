const path = require("path");
const { exec } = require("child_process");


const fileName = `hello_world${process.platform === "win32" ? ".exe" : ""}`;
const execFile = path.join(__dirname, fileName);

exec(execFile, (runError, stdout, stderr) => {
  const message = stdout;
  let errorMessage = undefined;
  if (runError) {
    errorMessage = `実行エラー: ${runError}`;
  } else if (stderr) {
    errorMessage = `標準エラー出力: ${stderr}`;
  }
  if (errorMessage) {
    console.error(`エラー発生...\nエラーは、「${errorMessage}」`);
  } else {
    console.info(`実行成功！\n実行結果：「${message}」`);
  }
});
