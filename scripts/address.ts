import { Address } from "@ton/core"

async function convertAddress() {
  const address = "a3935861f79daf59a13d6d182e1640210c02f98e3df18fda74b8f5ab141abf18"
const workChain = 0
    console.log("======================")
    console.log("Convert script is running....")

    const convertResult = await Address.parse("0:a3935861f79daf59a13d6d182e1640210c02f98e3df18fda74b8f5ab141abf18")
    console.log(`Converted address: ${convertResult}`)

}

convertAddress()
.then(() => process.exit(0))
.catch((error) => {
  console.error(error);
  process.exit(1);
});