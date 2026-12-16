
import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Pagination } from "@mui/material";
import { productDetailsPath } from "../../Helper/Helper";
import { showProductList, deleteProduct } from "../../Redux/ProductSlice";
import { Link } from "react-router-dom";
import {
  FacebookShareButton,
  TwitterShareButton,
  PinterestShareButton,
  WhatsappShareButton,
  FacebookShareCount,
} from "react-share";

import {
  FacebookIcon,
  TwitterIcon,
  PinterestIcon,
  WhatsappIcon,
} from "react-share";

export default function ProductDet() {
  const dispatch = useDispatch();

  const { list, totalpage } = useSelector((state) => state.proContent);

  const [totalRecords, setPage] = useState();
  const [delete_id, setDelete_id] = useState("");
  const [isDelete, setIsDelete] = useState(false);

  const urlShare = "https://www.webskitters.com/";

  useEffect(() => {
    dispatch(showProductList());
  }, [dispatch]);

  const handleChange = (event, pageno) => {
    setPage(pageno);

    dispatch(
      showProductList({
        page: pageno,
        perpage: 10,
      })
    );
  };

  const delete_func = async () => {
    if (delete_id === "") return;

    try {
      await dispatch(
        deleteProduct({
          id: delete_id,
        })
      );

      dispatch(showProductList());

      setDelete_id("");
      setIsDelete(false);
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  return (
    <>
      <div className="about_us_block position-relative">
        <div className="about_us_block_banner about_us_block_overlay position-relative">
          <div className="container">
            <div className="row justify-content-center align-items-center">
              <div className="col-lg-12">
                <div className="col-header-about">
                  <h2 className="fw-bold text-capitalize">
                    Custom Products
                  </h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="about_bakery p-50">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="about_bakery_content">
                <h2 className="position-relative">
                  Top Custom Products Of This Week. Hurry Up!! You Can Also
                  Share Your Customized Recipes With Us.
                </h2>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-3 col-md-6 col-12">
              <div className="latest-item">
                <img
                  className="img-fluid"
                  src="/images/prodet1.jpg"
                  alt="latest-item"
                />
                <h6>Cream filled doughnut</h6>
                <p>
                  Lorem ipsum dolor amet, consetec adipiscing elit. magna
                </p>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 col-12">
              <div className="latest-item">
                <img
                  className="img-fluid"
                  src="/images/prodet2.jpg"
                  alt="latest-item"
                />
                <h6>Chocolate Croissant</h6>
                <p>
                  Lorem ipsum dolor amet, consetec adipiscing elit. magna
                </p>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 col-12">
              <div className="latest-item">
                <img
                  className="img-fluid"
                  src="/images/prodet3.jpg"
                  alt="latest-item"
                />
                <h6>Chocolate Cupcake</h6>
                <p>
                  Lorem ipsum dolor amet, consetec adipiscing elit. magna
                </p>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 col-12">
              <div className="latest-item">
                <img
                  className="img-fluid"
                  src="/images/prodet4.jpg"
                  alt="latest-item"
                />
                <h6>Crusty Milk Bread</h6>
                <p>
                  Lorem ipsum dolor amet, consetec adipiscing elit. magna
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="about_bakery p-50">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="about_bakery_content">
                <h2 className="position-relative">
                  Check Our Custom Products
                </h2>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="row">
          {list?.map((item) => (
            <div
              className="col-12 col-md-6 col-lg-4 mb-4"
              key={item?._id}
            >
              <div className="productDataBox-outer h-100">
                <div className="productDataBox-inner h-100">
                  <div className="productDataBox h-100">
                    <h5>{item?.title}</h5>
                    <p>{item?.description}</p>
                    <div>
                      <img
                        className="img-fluid productdataimage"
                        src={
                          item?.image
                            ? productDetailsPath(item?.image)
                            : "error"
                        }
                        alt="product"
                      />
                    </div>
                    <div className="ed-del-button d-flex justify-content-center align-items-center">
                      <Link
                        to={`/product/detail/${item?._id}`}
                        className="btn btn-edit"
                      >
                        Edit
                      </Link>
                      <Link
                        to="#"
                        onClick={(event) => {
                          event.preventDefault();
                          setDelete_id(item?._id);
                          setIsDelete(true);
                        }}
                        className="btn btn-edit"
                      >
                        Delete
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

        </div>
        {isDelete && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 99999,
              background: "rgba(0,0,0,0.5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div className="alert_div">
              <h3>Are you sure?</h3>
              <p>You will not be able to recover this.</p>
              <button onClick={delete_func}>
                Confirm
              </button>
              <button onClick={() => setIsDelete(false)}>
                Cancel
              </button>
            </div>
          </div>
        )}
        <div className="row">
          <div className="col-12">
            <div className="pagination">
              <Pagination
                count={totalpage}
                onChange={handleChange}
                totalRecords={totalRecords}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="share-section p-50">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="about_bakery_content">
                <h2 className="position-relative">
                  Share our custom products with your near ones
                </h2>
              </div>
            </div>
          </div>

          <div className="row my-2 py-2">
            <div className="col-lg-12">
              <div className="share-section-details d-flex justify-content-center align-items-center">

                <div>
                  <FacebookShareButton url={urlShare}>
                    <FacebookIcon size={30} round={true} />
                    <FacebookShareCount url={urlShare} />
                  </FacebookShareButton>
                </div>

                <div>
                  <WhatsappShareButton url={urlShare}>
                    <WhatsappIcon size={30} round={true} />
                  </WhatsappShareButton>
                </div>

                <div>
                  <TwitterShareButton url={urlShare}>
                    <TwitterIcon size={30} round={true} />
                  </TwitterShareButton>
                </div>

                <div>
                  <PinterestShareButton url={urlShare}>
                    <PinterestIcon size={30} round={true} />
                  </PinterestShareButton>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>

    </>
  );
}
