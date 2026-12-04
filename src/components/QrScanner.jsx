import { useState } from 'react'
import jsQR from 'jsqr'

// props: onDecoded (получает текст из QR-кода)
export default function QrScanner({ onDecoded }) {
  const [msg, setMsg] = useState('')

  function handleFile(e) {
    const file = e.target.files[0]
    if (!file) return
    if (!file.type.startsWith('image/')) return setMsg('Выберите изображение (PNG или JPG).')
    const img = new Image()
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = img.width
      canvas.height = img.height
      const ctx = canvas.getContext('2d')
      ctx.drawImage(img, 0, 0)
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height)
      const code = jsQR(data.data, data.width, data.height)
      URL.revokeObjectURL(img.src)
      if (code) { setMsg('QR прочитан: ' + code.data); onDecoded(code.data) }
      else setMsg('QR-код не найден. Попробуйте более чёткое изображение.')
    }
    img.src = URL.createObjectURL(file)
  }

  return (
    <div className="box">
      <h3 className="lab">QR-сканер</h3>
      <p className="muted">Загрузите картинку с QR-кодом. Ссылка будет извлечена и проверена до перехода.</p>
      <input type="file" accept="image/*" onChange={handleFile} aria-label="Изображение с QR-кодом" />
      {msg && <p role="status">{msg}</p>}
    </div>
  )
}
