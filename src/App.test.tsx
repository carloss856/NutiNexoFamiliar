import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'
import { useFamilyStore } from './store/familyStore'

describe('App', () => {
  beforeEach(() => {
    localStorage.clear()
    useFamilyStore.getState().resetAll()
  })

  it('renders the product entry screen', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /NutriNexo Familiar/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Crear perfil/i })).toBeInTheDocument()
  })

  it('completes profile, result and weekly guide flow', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: /Crear perfil/i }))
    await user.type(screen.getByLabelText(/Nombre familiar referencial/i), 'Familia Perez')
    await user.click(screen.getByRole('checkbox'))
    await user.click(screen.getByRole('button', { name: /Guardar perfil/i }))

    await user.type(screen.getByLabelText(/Nombre o rol referencial/i), 'Mama')
    await user.clear(screen.getByLabelText(/Edad/i))
    await user.type(screen.getByLabelText(/Edad/i), '35')
    await user.click(screen.getByRole('button', { name: /Agregar integrante/i }))

    await user.click(screen.getByRole('button', { name: /Calcular/i }))
    expect(
      screen.getByRole('heading', { name: /Calculo nutricional familiar/i }),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Generar guia semanal/i }))
    await user.click(screen.getByRole('button', { name: /^Generar guia$/i }))

    expect(await screen.findByText('Lunes')).toBeInTheDocument()
  })
})
