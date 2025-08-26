import fs from "fs";

export const deleteFiles = (files) => {
  files.forEach((f) => {
    if (fs.existsSync(f.path)) fs.unlinkSync(f.path);
  });
};
