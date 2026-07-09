import { readFile, writeFile } from "fs/promises";
// import { console } from "inspector";

// Read File

// const read_File = async (fileName) => {
//   const file_Data = await readFile(fileName, "utf-8");
//   console.log(file_Data);
// };

// read_File("sample.txt");

// create file

const create_File = async (fileName, content) => {
  await writeFile(fileName, content);
  console.log(`${fileName} is created successfully`);
};

create_File("test2.txt", "Hii im a file created by write file function...");
// create_File(`test.txt`);
