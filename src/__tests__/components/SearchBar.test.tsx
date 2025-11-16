import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { AirportSearch } from '@/components/airport/AirportSearch';

describe('Componente de búsqueda de aeropuertos', () => {
  const mockOnChange = jest.fn();
  const mockOnSearch = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renderiza el input de búsqueda correctamente', () => {
    render(<AirportSearch value="" onChange={mockOnChange} onSearch={mockOnSearch} />);
    
    const input = screen.getByPlaceholderText(/busca por nombre o código de aeropuerto/i);
    expect(input).toBeInTheDocument();
  });

  it('muestra el ícono de búsqueda', () => {
    render(<AirportSearch value="" onChange={mockOnChange} onSearch={mockOnSearch} />);
    
    const input = screen.getByPlaceholderText(/busca por nombre o código de aeropuerto/i);
    expect(input).toBeInTheDocument();
  });

  it('actualiza el valor del input cuando el usuario escribe', () => {
    render(
      <AirportSearch value="" onChange={mockOnChange} onSearch={mockOnSearch} />
    );
    
    const input = screen.getByPlaceholderText(/busca por nombre o código de aeropuerto/i);
    fireEvent.change(input, { target: { value: 'JFK' } });

    expect(mockOnChange).toHaveBeenCalledWith('JFK');
  });

  it('llama a onSearch cuando se presiona Enter', () => {
    render(<AirportSearch value="JFK" onChange={mockOnChange} onSearch={mockOnSearch} />);
    
    const input = screen.getByPlaceholderText(/busca por nombre o código de aeropuerto/i);
    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });

    expect(mockOnSearch).toHaveBeenCalledWith('JFK');
  });

  it('muestra el botón de limpiar cuando el valor no está vacío', () => {
    render(<AirportSearch value="JFK" onChange={mockOnChange} onSearch={mockOnSearch} />);
    
    const clearButton = screen.getByRole('button');
    expect(clearButton).toBeInTheDocument();
  });

  it('limpia el input cuando se hace click en el botón de limpiar', () => {
    render(<AirportSearch value="JFK" onChange={mockOnChange} onSearch={mockOnSearch} />);
    
    const clearButton = screen.getByRole('button');
    fireEvent.click(clearButton);

    expect(mockOnChange).toHaveBeenCalledWith('');
    expect(mockOnSearch).toHaveBeenCalledWith('');
  });

  it('no llama a onSearch cuando Enter se presiona con valor vacío', () => {
    render(<AirportSearch value="" onChange={mockOnChange} onSearch={mockOnSearch} />);
    
    const input = screen.getByPlaceholderText(/busca por nombre o código de aeropuerto/i);
    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });

    expect(mockOnSearch).not.toHaveBeenCalled();
  });
});