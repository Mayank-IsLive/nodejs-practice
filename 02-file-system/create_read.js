// creating and reading a file with javascript in node js

import { error } from "console";
import { read } from "fs";
import { writeFile, readFile } from "fs/promises";

// creating file

const create_File = async (fileName, content) => {
  try {
    await writeFile(fileName, content);
    console.log(`${fileName} is created Successfully !`);

    // read file
    const fileData = await readFile(fileName, "utf-8");
    console.log(`${fileName} content : ${fileData}`);
  } catch (error) {
    console.error(error.message);
  }
};

const main = async () => {
  await create_File(
    "mayank.txt",
    "Hii Im Mayank Sarawal and i created this file using writefile method in node.js",
  );
};

main();
