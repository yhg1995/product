import React, { useEffect, useState } from "react";
import { useParams, useNavigate, data } from "react-router-dom";
import { ProductApi } from "../api/axiosInstance";
import type { ProductDto } from "../types/Product";
import "./ProductDetail.css";

const ProductDetail: React.FC = () => {
  const { num } = useParams<{ num: string }>();
  const navigate = useNavigate();
  const [Product, setProduct] = useState<ProductDto | null>(null);

  useEffect(() => {
    if (num) {
      ProductApi.getDetail(Number(num))
        .then((res) => setProduct(res.data))
        .catch(console.error);
    }
  }, [num]);

  const handleUpdate = async () => {
    if (!Product) return;

    if (!Product.name.trim()) {
      return alert("상품을 입력해 주세요.");
    }

    await ProductApi.update(Number(num), Product);
    alert("수정완료");
    navigate("/");
  };

  const handleDelete = async () => {
    if (!window.confirm("정말로 삭제하시겠습니까?")) {
      return;
    }

    await ProductApi.delete(Number(num));
    alert("삭제완료");
    navigate("/");
  };

  if (!Product) return <div className="detail-page">Loading...</div>;

  return (
    <div className="detail-page">
      <div className="detail-card">
        <h2>상품 상세 정보</h2>

        <div className="form-group">
          <label>상품명</label>
          <input
            key={`name-${num}`}
            className="input-field"
            value={Product.name}
            onChange={(e) => setProduct({ ...Product, name: e.target.value })}
            autoFocus
          />
        </div>
        <div className="form-group">
          <label>가격</label>
          <input
            key={`price-${num}`}
            className="input-field"
            type="number"
            value={Product.price || 0}
            onChange={(e) =>
              setProduct({ ...Product, price: Number(e.target.value) })
            }
          />
        </div>

        <div className="form-group">
          <label>수량</label>
          <input
            key={`amount-${num}`}
            className="input-field"
            type="number"
            value={Product.amount || 0}
            onChange={(e) =>
              setProduct({ ...Product, amount: Number(e.target.value) })
            }
          />
        </div>

        <div className="button-group">
          <button className="btn btn-list" onClick={() => navigate("/")}>
            목록으로
          </button>
          <button className="btn btn-update" onClick={handleUpdate}>
            수정 완료
          </button>
          <button className="btn btn-delete" onClick={handleDelete}>
            삭제
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
