
import { useEffect, useState, type FormEvent } from 'react';

type ModuleKey = 'aves' | 'comida' | 'anime';

interface FieldConfig {
  key: string;
  label: string;
  type?: 'text' | 'number' | 'list' | 'select';
  options?: string[];
  min?: number;
  step?: number;
}

interface ModuleConfig {
  title: string;
  fields: FieldConfig[];
}

interface ModuleRecord {
  id: string;
  content?: Record<string, unknown>;
  [key: string]: unknown;
}

const moduleConfigs: Record<ModuleKey, ModuleConfig> = {
  aves: {
    title: 'Aves',
    fields: [
      { key: 'nombre', label: 'Nombre' },
      { key: 'especie', label: 'Especie' },
      { key: 'habitat', label: 'Hábitat' },
      { key: 'alimentacion', label: 'Alimentación' }
    ]
  },
  comida: {
    title: 'Comida',
    fields: [
      { key: 'nombre', label: 'Nombre' },
      {
        key: 'categoria',
        label: 'Categoría',
        type: 'select',
        options: ['desayuno', 'comida', 'cena', 'postre']
      },
      { key: 'ingredientes', label: 'Ingredientes', type: 'list' },
      { key: 'descripcion', label: 'Descripción' },
      {
        key: 'tiempoPreparacion',
        label: 'Tiempo de preparación (minutos)',
        type: 'number',
        min: 1,
        step: 1
      },
      {
        key: 'dificultad',
        label: 'Dificultad',
        type: 'select',
        options: ['facil', 'media', 'dificil']
      },
      {
        key: 'precio',
        label: 'Precio',
        type: 'number',
        min: 0,
        step: 0.01
      },
      { key: 'paisOrigen', label: 'País de origen' }
    ]
  },
  anime: {
    title: 'Anime',
    fields: [
      { key: 'titulo', label: 'Título' },
      { key: 'estudio', label: 'Estudio' },
      { key: 'genero', label: 'Géneros', type: 'list' },
      { key: 'anio', label: 'Año', type: 'number' }
    ]
  }
};

interface Props {
  module: ModuleKey;
}

export default function ModuleManager({ module }: Props) {
  const config = moduleConfigs[module];

  const [records, setRecords] = useState<ModuleRecord[]>([]);
  const [values, setValues] = useState<Record<string, string>>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  async function loadRecords(silent = false) {
    try {
      if (!silent) {
        setLoading(true);
        setError('');
      }

      const response = await fetch(`/api/${module}`);

      if (!response.ok) {
        throw new Error('No fue posible cargar los registros.');
      }

      const data = await response.json();
      const items = Array.isArray(data)
        ? data
        : data.records ?? data.data ?? [];

      setRecords(items);
    } catch (err) {
      if (!silent) {
        setError(
          err instanceof Error ? err.message : 'Error al cargar datos.'
        );
      }
    } finally {
      if (!silent) {
        setLoading(false);
      }
    }
  }

  useEffect(() => {
    setValues({});
    setEditingId(null);
    setMessage('');

    loadRecords();

    const intervalId = window.setInterval(() => {
      loadRecords(true);
    }, 5000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [module]);

  function resetForm() {
    setValues({});
    setEditingId(null);
  }

  function editRecord(record: ModuleRecord) {
    const content = record.content ?? record;
    const nextValues: Record<string, string> = {};

    config.fields.forEach((field) => {
      const value = content[field.key];

      nextValues[field.key] = Array.isArray(value)
        ? value.join(', ')
        : value == null
          ? ''
          : String(value);
    });

    setValues(nextValues);
    setEditingId(record.id);
    setMessage('');
  }

  async function saveRecord(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      setSaving(true);
      setError('');
      setMessage('');

      const content: Record<string, unknown> = {};

      config.fields.forEach((field) => {
        const value = values[field.key] ?? '';

        if (field.type === 'list') {
          content[field.key] = value
            .split(',')
            .map((item) => item.trim())
            .filter(Boolean);
        } else if (field.type === 'number') {
          content[field.key] = Number(value);
        } else {
          content[field.key] = value.trim();
        }
      });

      const response = await fetch(
        editingId
          ? `/api/${module}/${editingId}`
          : `/api/${module}`,
        {
          method: editingId ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(content)
        }
      );

      if (!response.ok) {
        const result = await response.json().catch(() => null);
        throw new Error(
          result?.mensaje ?? 'No fue posible guardar el registro.'
        );
      }

      const wasEditing = Boolean(editingId);
      resetForm();
      setMessage(wasEditing ? 'Registro actualizado.' : 'Registro creado.');
      await loadRecords();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al guardar.');
    } finally {
      setSaving(false);
    }
  }

  async function deleteRecord(id: string) {
    if (!window.confirm('¿Seguro que deseas eliminar el registro?')) {
      return;
    }

    try {
      setError('');
      setMessage('');

      const response = await fetch(`/api/${module}/${id}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        throw new Error('No fue posible eliminar el registro.');
      }

      if (editingId === id) {
        resetForm();
      }

      setMessage('Registro eliminado.');
      await loadRecords();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al eliminar.');
    }
  }

  function getContent(record: ModuleRecord) {
    return record.content ?? record;
  }

  return (
    <section className="data-section">
      <div className="data-heading">
        <div>
          <h2>Administrar {config.title}</h2>
          <p>Registra, consulta, edita y elimina información.</p>
        </div>
        <span className="module-count">
          {records.length} registros
        </span>
      </div>

      <form className="movie-form" onSubmit={saveRecord}>
        <h3>{editingId ? 'Editar registro' : 'Nuevo registro'}</h3>

        <div className="form-grid">
          {config.fields.map((field) => (
            <label key={field.key}>
              {field.label}

              {field.type === 'select' ? (
                <select
                  required
                  value={values[field.key] ?? ''}
                  onChange={(event) =>
                    setValues((previous) => ({
                      ...previous,
                      [field.key]: event.target.value
                    }))
                  }
                >
                  <option value="">Selecciona una opción</option>
                  {field.options?.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type={field.type === 'number' ? 'number' : 'text'}
                  required
                  min={field.min}
                  step={field.step}
                  value={values[field.key] ?? ''}
                  onChange={(event) =>
                    setValues((previous) => ({
                      ...previous,
                      [field.key]: event.target.value
                    }))
                  }
                  placeholder={
                    field.type === 'list'
                      ? 'Separa los valores con comas'
                      : `Ingresa ${field.label.toLowerCase()}`
                  }
                />
              )}
            </label>
          ))}
        </div>

        <div className="movie-actions">
          <button className="save-button" type="submit" disabled={saving}>
            {saving
              ? 'Guardando...'
              : editingId
                ? 'Guardar cambios'
                : 'Registrar'}
          </button>

          {editingId && (
            <button
              className="cancel-button"
              type="button"
              onClick={resetForm}
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      {message && <p className="success-message">{message}</p>}
      {error && <p className="data-error">{error}</p>}

      <div className="data-heading">
        <h3>Registros de {config.title}</h3>
        <button type="button" onClick={() => loadRecords()}>
          Actualizar lista
        </button>
      </div>

      {loading ? (
        <p>Cargando registros...</p>
      ) : records.length === 0 ? (
        <p>No hay registros todavía.</p>
      ) : (
        <div className="movie-grid">
          {records.map((record) => {
            const content = getContent(record);

            return (
              <article className="movie-card" key={record.id}>
                {config.fields.map((field) => {
                  const value = content[field.key];
                  const displayValue = Array.isArray(value)
                    ? value.join(', ')
                    : String(value ?? 'No especificado');

                  return (
                    <p key={field.key}>
                      <strong>{field.label}:</strong> {displayValue}
                    </p>
                  );
                })}

                <div className="movie-actions">
                  <button
                    className="edit-button"
                    type="button"
                    onClick={() => editRecord(record)}
                  >
                    Editar
                  </button>
                  <button
                    className="delete-button"
                    type="button"
                    onClick={() => deleteRecord(record.id)}
                  >
                    Eliminar
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
