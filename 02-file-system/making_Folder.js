import { mkdir, rmdir, rm } from "fs/promises";
import { existsSync } from "fs";

const making_Dir = async (folder) => {
  try {
    await mkdir(folder, { recursive: true });
    console.log("Created Successfully");
  } catch (error) {
    console.error(error.message);
  }
};

// making_Dir("components/data/images");

// removing directory ...

const remove = async (targetName) => {
  try {
    if (existsSync(targetName)) {
      await rm(targetName, { recursive: true, force: true });
      console.log("Remove Successfully");
    } else {
      console.log("Already removed (*target not exist) ");
    }
  } catch (error) {
    console.error(error.message);
  }
};

remove("test2.txt");
