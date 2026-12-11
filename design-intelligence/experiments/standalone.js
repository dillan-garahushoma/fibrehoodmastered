const dialog = document.querySelector("#video-dialog")
const openDialog = document.querySelector("#open-dialog")
const closeDialog = document.querySelector("#close-dialog")

openDialog.addEventListener("click", () => dialog.showModal())
closeDialog.addEventListener("click", () => dialog.close())
dialog.addEventListener("close", () => openDialog.focus())

let activationCount = 0
const rippleButton = document.querySelector("#ripple-button")
const output = document.querySelector("#clicks")

rippleButton.addEventListener("click", (event) => {
  activationCount += 1
  output.value = `${activationCount} ${activationCount === 1 ? "activation" : "activations"}`

  const bounds = rippleButton.getBoundingClientRect()
  const x = event.detail === 0 ? bounds.width / 2 : event.clientX - bounds.left
  const y = event.detail === 0 ? bounds.height / 2 : event.clientY - bounds.top
  const ripple = document.createElement("span")
  ripple.className = "ripple"
  ripple.style.left = `${x}px`
  ripple.style.top = `${y}px`
  rippleButton.append(ripple)
  ripple.addEventListener("animationend", () => ripple.remove(), { once: true })
})
