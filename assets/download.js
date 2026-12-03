const link = document.querySelector("[data-release]");
const repository = "jbperezrd-blip/viral-clip-ai-studio";
const installer = "Viral-Clip-AI-Studio-Setup.exe";
const tag = link?.dataset.release;

if (tag && /^v\d+\.\d+\.\d+$/.test(tag)) {
  fetch(`https://api.github.com/repos/${repository}/releases/tags/${tag}`, { cache: "no-store" })
    .then(response => response.ok ? response.json() : null)
    .then(release => {
      const asset = release?.assets?.find(item => item.name === installer && item.state === "uploaded");
      if (release?.draft === false && release.tag_name === tag && asset?.size > 0) {
        link.href = `https://github.com/${repository}/releases/download/${tag}/${installer}`;
        link.textContent = `Descargar instalador ${tag.slice(1)}`;
      }
    })
    .catch(() => { /* The releases page remains available if GitHub cannot be reached. */ });
}
