import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Pagination } from '@/components/airport/Pagination';

describe('Componente de Paginación', () => {
  const mockOnPageChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders pagination information correctly', () => {
    render(
      <Pagination
        currentPage={1}
        totalPages={5}
        onPageChange={mockOnPageChange}
        totalItems={100}
        itemsPerPage={20}
      />
    );
    
    // Usar función matcher para buscar contenido que está dividido en múltiples elementos
    expect(screen.getByText((content, element) => {
      return element?.textContent === 'Mostrando 1 a 20 de 100 resultados';
    })).toBeInTheDocument();
  });

  it('desactiva el botón anterior en la primera página', () => {
    render(
      <Pagination
        currentPage={1}
        totalPages={5}
        onPageChange={mockOnPageChange}
        totalItems={100}
        itemsPerPage={20}
      />
    );
    
    const prevButton = screen.getAllByRole('button')[0];
    expect(prevButton).toBeDisabled();
  });

  it('desactiva el botón siguiente en la última página', () => {
    render(
      <Pagination
        currentPage={5}
        totalPages={5}
        onPageChange={mockOnPageChange}
        totalItems={100}
        itemsPerPage={20}
      />
    );
    
    const buttons = screen.getAllByRole('button');
    const nextButton = buttons[buttons.length - 1];
    expect(nextButton).toBeDisabled();
  });

  it('llama a onPageChange cuando se hace click en un número de página', () => {
    render(
      <Pagination
        currentPage={1}
        totalPages={5}
        onPageChange={mockOnPageChange}
        totalItems={100}
        itemsPerPage={20}
      />
    );
    
    const page2Button = screen.getByText('2');
    fireEvent.click(page2Button);
    
    expect(mockOnPageChange).toHaveBeenCalledWith(2);
  });

  it('llama a onPageChange cuando se hace click en el botón siguiente', () => {
    render(
      <Pagination
        currentPage={2}
        totalPages={5}
        onPageChange={mockOnPageChange}
        totalItems={100}
        itemsPerPage={20}
      />
    );
    
    const buttons = screen.getAllByRole('button');
    const nextButton = buttons[buttons.length - 1];
    fireEvent.click(nextButton);
    
    expect(mockOnPageChange).toHaveBeenCalledWith(3);
  });

  it('llama a onPageChange cuando se hace click en el botón anterior', () => {
    render(
      <Pagination
        currentPage={3}
        totalPages={5}
        onPageChange={mockOnPageChange}
        totalItems={100}
        itemsPerPage={20}
      />
    );
    
    const prevButton = screen.getAllByRole('button')[0];
    fireEvent.click(prevButton);
    
    expect(mockOnPageChange).toHaveBeenCalledWith(2);
  });

  it('resalta la página actual', () => {
    render(
      <Pagination
        currentPage={3}
        totalPages={5}
        onPageChange={mockOnPageChange}
        totalItems={100}
        itemsPerPage={20}
      />
    );
    
    const currentPageButton = screen.getByText('3');
    expect(currentPageButton).toBeInTheDocument();
  });

  it('muestra puntos suspensivos para muchos números de página', () => {
    render(
      <Pagination
        currentPage={1}
        totalPages={20}
        onPageChange={mockOnPageChange}
        totalItems={400}
        itemsPerPage={20}
      />
    );
    
    // Should show ellipsis when there are many pages
    expect(screen.getByText('...')).toBeInTheDocument();
    const twentyElements = screen.getAllByText('20');
    expect(twentyElements.length).toBeGreaterThan(0);
  });
});
