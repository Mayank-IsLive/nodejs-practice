import { readFile, appendFile } from "fs/promises";

const append_File = async (fileName, content) => {
  try {
    await appendFile(fileName, content);
    console.log(` Append Succesffully `);

    const fileData = await readFile(fileName, "utf-8");
    console.log(fileData);
  } catch (error) {
    console.log(` Current file : ${fileName} Status : Data not inserted  !`);
    console.error(error.message);
  }
};

const handler = async () => {
  await append_File(
    "mayank.txt",
    "\nAnother me is written this paragraph with the help of appendFile !",
  );
};

handler();
