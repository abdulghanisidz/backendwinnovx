exports.run = async (plan) => {
    return {
      files: [
        {
          name: "index.html",
          content: `<html><body><h1>${plan.description}</h1></body></html>`
        },
        {
          name: "style.css",
          content: `body { font-family: Arial; }`
        }
      ]
    };
  };