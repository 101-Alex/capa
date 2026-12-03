import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import './AvesPanel.css'

/**
 * Panel exclusivo del módulo Aves.
 *
 * Componente nuevo creado por CANEK para la rama `aves`:
 * - CRUD contra /api/aves (misma infraestructura que el resto de CAPA).
 * - Carga de imagen por archivo (redimensionado a JPEG en el navegador)
 *   o por URL externa; el valor se guarda en content.imagen.
 * - Galería con 10 aves representativas de Campeche.
 */

interface AveContent {
  nombre?: string
  especie?: string
  habitat?: string
  alimentacion?: string
  imagen?: string
}

interface AveRecord {
  id: string
  created_at: string
  autor: string
  modulo: string
  content: AveContent
}

interface GalleryBird {
  archivo: string
  nombre: string
  especie: string
  nota: string
}

/** Aves representativas de Campeche (imágenes en frontend/public/aves/). */
const avesCampeche: GalleryBird[] = [
  {
    archivo: '/aves/pavo-ocelado.jpg',
    nombre: 'Pavo ocelado',
    especie: 'Meleagris ocellata',
    nota: 'Endémico de la península de Yucatán; símbolo de la región.',
  },
  {
    archivo: '/aves/guacamaya-verde.jpg',
    nombre: 'Guacamaya verde',
    especie: 'Ara ambiguus',
    nota: 'Guacamaya en peligro presente en la selva de Campeche.',
  },
  {
    archivo: '/aves/guacamaya-roja.jpg',
    nombre: 'Guacamaya roja',
    especie: 'Ara macao',
    nota: 'Habita las selvas húmedas de la Reserva de la Biosfera.',
  },
  {
    archivo: '/aves/aguila-arpa.jpg',
    nombre: 'Águila arpía',
    especie: 'Harpia harpyja',
    nota: 'Depredadora tope de la selva alta campechana.',
  },
  {
    archivo: '/aves/tucan-arcoiris.jpg',
    nombre: 'Tucán pico de arcoíris',
    especie: 'Ramphastos sulfuratus',
    nota: 'Frugívoro común en el dosel de la selva.',
  },
  {
    archivo: '/aves/loro-corona-azul.jpg',
    nombre: 'Loro corona azul',
    especie: 'Amazona aestiva',
    nota: 'Psitácido frecuente en bosques y palmares.',
  },
  {
    archivo: '/aves/colibri-rubio.jpg',
    nombre: 'Colibrí rubio',
    especie: 'Archilochus colubris',
    nota: 'Migrador que visita jardines y bordes de selva.',
  },
  {
    archivo: '/aves/pelicano-pico-anaranjado.jpg',
    nombre: 'Pelícano pico anaranjado',
    especie: 'Pelecanus occidentalis',
    nota: 'Costas y estuarios del Golfo, incluida la costa campechana.',
  },
  {
    archivo: '/aves/garza-azul.jpg',
    nombre: 'Garza azul',
    especie: 'Egretta caerulea',
    nota: 'Humedales, lagunas costeras y manglares.',
  },
  {
    archivo: '/aves/zopilote.jpg',
    nombre: 'Zopilote cabecinegro',
    especie: 'Coragyps atratus',
    nota: 'Carroñero común en toda la región.',
  },
]

const formularioVacio = {
  nombre: '',
  especie: '',
  habitat: '',
  alimentacion: '',
  imagen: '',
}

/** Redimensiona la imagen a como máximo 600px y la convierte a JPEG base64. */
function procesarImagen(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('El archivo seleccionado no es una imagen.'))
      return
    }

    const reader = new FileReader()

    reader.onerror = () => reject(new Error('No se pudo leer el archivo.'))
    reader.onload = () => {
      const img = new Image()

      img.onerror = () => reject(new Error('La imagen no es válida.'))
      img.onload = () => {
        const maximo = 600
        const escala = Math.min(1, maximo / Math.max(img.width, img.height))
        const ancho = Math.round(img.width * escala)
        const alto = Math.round(img.height * escala)

        const canvas = document.createElement('canvas')
        canvas.width = ancho
        canvas.height = alto

        const contexto = canvas.getContext('2d')
        if (!contexto) {
          reject(new Error('No se pudo procesar la imagen.'))
          return
        }

        contexto.drawImage(img, 0, 0, ancho, alto)
        resolve(canvas.toDataURL('image/jpeg', 0.75))
      }

      img.src = String(reader.result)
    }

    reader.readAsDataURL(file)
  })
}

export default function AvesPanel() {
  const [records, setRecords] = useState<AveRecord[]>([])
  const [values, setValues] = useState(formularioVacio)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  async function loadRecords(silent = false) {
    try {
      if (!silent) {
        setLoading(true)
        setError('')
      }

      const response = await fetch('/api/aves')

      if (!response.ok) {
        throw new Error('No fue posible cargar los registros de aves.')
      }

      const data = await response.json()
      const items: AveRecord[] = Array.isArray(data)
        ? data
        : data.records ?? data.data ?? []

      setRecords(items)
    } catch (err) {
      if (!silent) {
        setError(err instanceof Error ? err.message : 'Error al cargar aves.')
      }
    } finally {
      if (!silent) {
        setLoading(false)
      }
    }
  }

  useEffect(() => {
    setValues(formularioVacio)
    setEditingId(null)
    setMessage('')

    loadRecords()

    const intervalId = window.setInterval(() => {
      loadRecords(true)
    }, 5000)

    return () => {
      window.clearInterval(intervalId)
    }
  }, [])

  function resetForm() {
    setValues(formularioVacio)
    setEditingId(null)
  }

  function editRecord(record: AveRecord) {
    const content = record.content ?? {}

    setValues({
      nombre: content.nombre ?? '',
      especie: content.especie ?? '',
      habitat: content.habitat ?? '',
      alimentacion: content.alimentacion ?? '',
      imagen: content.imagen ?? '',
    })
    setEditingId(record.id)
    setMessage('')
    setError('')

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function onFileSelected(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return

    try {
      setError('')
      const dataUrl = await procesarImagen(file)
      setValues((prev) => ({ ...prev, imagen: dataUrl }))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo cargar la imagen.')
    } finally {
      // Permite volver a elegir el mismo archivo.
      event.target.value = ''
    }
  }

  async function saveRecord(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    try {
      setSaving(true)
      setError('')
      setMessage('')

      const content: AveContent = {
        nombre: values.nombre.trim(),
        especie: values.especie.trim(),
        habitat: values.habitat.trim(),
        alimentacion: values.alimentacion.trim(),
      }

      const imagen = values.imagen.trim()
      if (imagen) {
        content.imagen = imagen
      }

      const response = await fetch(
        editingId ? `/api/aves/${editingId}` : '/api/aves',
        {
          method: editingId ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(content),
        },
      )

      if (!response.ok) {
        const result = await response.json().catch(() => null)
        throw new Error(result?.mensaje ?? 'No fue posible guardar el ave.')
      }

      const wasEditing = Boolean(editingId)
      resetForm()
      setMessage(wasEditing ? 'Ave actualizada correctamente.' : 'Ave registrada correctamente.')
      await loadRecords()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al guardar el ave.')
    } finally {
      setSaving(false)
    }
  }

  async function deleteRecord(id: string, nombre: string) {
    if (!window.confirm(`¿Seguro que deseas eliminar "${nombre || 'este ave'}"?`)) {
      return
    }

    try {
      setError('')
      setMessage('')

      const response = await fetch(`/api/aves/${id}`, { method: 'DELETE' })

      if (!response.ok) {
        throw new Error('No fue posible eliminar el ave.')
      }

      if (editingId === id) {
        resetForm()
      }

      setMessage('Ave eliminada correctamente.')
      await loadRecords()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al eliminar el ave.')
    }
  }

  const registrando = !editingId

  return (
    <>
      <form className="movie-form" onSubmit={saveRecord}>
        <h3>{editingId ? 'Editar ave' : 'Registrar nueva ave'}</h3>

        <div className="form-grid">
          <label>
            Nombre
            <input
              required
              value={values.nombre}
              onChange={(e) => setValues({ ...values, nombre: e.target.value })}
              placeholder="Ej. Pavo ocelado"
            />
          </label>

          <label>
            Especie
            <input
              required
              value={values.especie}
              onChange={(e) => setValues({ ...values, especie: e.target.value })}
              placeholder="Ej. Meleagris ocellata"
            />
          </label>

          <label>
            Hábitat
            <input
              required
              value={values.habitat}
              onChange={(e) => setValues({ ...values, habitat: e.target.value })}
              placeholder="Ej. Selva baja y sabana"
            />
          </label>

          <label>
            Alimentación
            <input
              required
              value={values.alimentacion}
              onChange={(e) => setValues({ ...values, alimentacion: e.target.value })}
              placeholder="Ej. Semillas e insectos"
            />
          </label>

          <label className="full-width">
            Imagen (opcional): sube un archivo o pega una URL
            <div className="image-row">
              <input
                type="file"
                accept="image/*"
                onChange={onFileSelected}
                aria-label="Subir imagen del ave"
              />
              <input
                type="url"
                value={values.imagen.startsWith('data:') ? '' : values.imagen}
                onChange={(e) => setValues({ ...values, imagen: e.target.value })}
                placeholder="https://ejemplo.com/ave.jpg"
                aria-label="URL de la imagen del ave"
              />
            </div>
          </label>

          {values.imagen && (
            <div className="image-preview full-width">
              <img src={values.imagen} alt="Vista previa del ave" />
              <button
                type="button"
                className="cancel-button"
                onClick={() => setValues({ ...values, imagen: '' })}
              >
                Quitar imagen
              </button>
            </div>
          )}
        </div>

        <div className="movie-actions">
          <button className="save-button" type="submit" disabled={saving}>
            {saving ? 'Guardando...' : editingId ? 'Guardar cambios' : 'Registrar ave'}
          </button>

          {editingId && (
            <button type="button" className="cancel-button" onClick={resetForm} disabled={saving}>
              Cancelar
            </button>
          )}
        </div>
      </form>

      {message && <p className="success-message">{message}</p>}
      {error && <p className="data-error">{error}</p>}

      <div className="data-heading">
        <div>
          <h3>Aves registradas</h3>
          <p>Registros consultados desde la tabla compartida records.</p>
        </div>
        <span className="module-count">{records.length} REGISTROS</span>
      </div>

      {loading ? (
        <p className="data-message">Cargando aves...</p>
      ) : records.length === 0 ? (
        <p className="data-message">No hay aves registradas todavía.</p>
      ) : (
        <div className="movie-grid">
          {records.map((record) => {
            const content = record.content ?? {}

            return (
              <article className="movie-card ave-card" key={record.id}>
                <div className="ave-thumb">
                  {content.imagen ? (
                    <img src={content.imagen} alt={content.nombre ?? 'Ave'} />
                  ) : (
                    <span className="movie-card-icon">🪶</span>
                  )}
                </div>

                <div>
                  <h3>{content.nombre ?? 'Sin nombre'}</h3>
                  <p>
                    <strong>Especie:</strong> {content.especie ?? 'No especificado'}
                  </p>
                  <p>
                    <strong>Hábitat:</strong> {content.habitat ?? 'No especificado'}
                  </p>
                  <p>
                    <strong>Alimentación:</strong> {content.alimentacion ?? 'No especificado'}
                  </p>
                  <small>Registrado por: {record.autor}</small>
                </div>

                <div className="movie-actions">
                  <button type="button" className="edit-button" onClick={() => editRecord(record)}>
                    Editar
                  </button>
                  <button
                    type="button"
                    className="delete-button"
                    onClick={() => deleteRecord(record.id, content.nombre ?? '')}
                  >
                    Eliminar
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      )}

      <div className="data-heading aves-gallery-heading">
        <div>
          <h3>Aves representativas de Campeche</h3>
          <p>Galería de referencia de la biodiversidad de la región.</p>
        </div>
        <span className="module-count">10 AVES</span>
      </div>

      <div className="aves-gallery">
        {avesCampeche.map((ave) => (
          <figure className="gallery-card" key={ave.archivo}>
            <img src={ave.archivo} alt={ave.nombre} loading="lazy" />
            <figcaption>
              <strong>{ave.nombre}</strong>
              <em>{ave.especie}</em>
              <span>{ave.nota}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <p className="gallery-credits">
        Imágenes: Wikimedia Commons (licencias libres). Uso académico.
        {registrando ? '' : ' Edición en curso: los cambios se guardan al enviar el formulario.'}
      </p>
    </>
  )
}
