import type { GuitarItem } from "../types";

type GuitarProps = {
  guitar: GuitarItem
  onAddToCart: (item: GuitarItem) => void
}

export function Guitar({ guitar, onAddToCart }: GuitarProps) {
  return (
    <div className="col-md-6 col-lg-4 my-4 row align-items-center">
      <div className="col-4">
        <img
          className="img-fluid"
          src={`/img/${guitar.image}.jpg`}
          alt={`imagen ${guitar.name}`}
        />
      </div>
      <div className="col-8">
        <h3 className="text-black fs-4 fw-bold text-uppercase">
          {guitar.name}
        </h3>
        <p>{guitar.description}</p>
        <p className="fw-black text-primary fs-3">${guitar.price}</p>
        <button
          type="button"
          className="btn btn-dark w-100"
          onClick={() => onAddToCart(guitar)}
        >
          Agregar al Carrito
        </button>
      </div>
    </div>
  );
}
