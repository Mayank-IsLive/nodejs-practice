import { resolve } from "dns";
import path from "path";

// join two or more file
const fullPath = path.join("/path", "mayank.txt", "test.txt");
// console.log("file path : ", fullPath);

// find absolute path

const absolute_path = path.resolve();
// console.log("We are currently working in this directory:", absolute_path);

// extentions

const extension = path.extname("resume.docx");
if (extension == ".pdf") {
  console.log("Okay");
} else {
  console.log("No Supported");
}

console.log(extension);
