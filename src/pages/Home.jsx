import React, { useEffect } from 'react'
import Header from "../Components/Header"
import { Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { getAllproducts } from '../redux/slices/productSlice'


function Home() {
  const dispatch = useDispatch()
  const { loading, allProducts, error } = useSelector(state => state.productReducer)

  console.log(allProducts);



  useEffect(() => {
    dispatch(getAllproducts())
  }, [])
  return (

    <>
      <Header />
      <div className='container py-5' >
        {
          loading ?
            <div className='text-center my-5 fw-border fs-5'><img width="80px" className="me-2" src="https://media.tenor.com/UnFx-k_lSckAAAAM/amalie-steiness.gif" alt="loading" />Loading...</div>
            :
            <div className='row my-5' >
              {/* dulipcate */}
              {
                allProducts?.length > 0 ?
                  allProducts?.map(product => (
                      <div key={product?.id} className='col-md-3 mb-2' >
                      {/* card */}
                      <Card >
                        <Card.Img height={'250px'} variant="top" src={product?.thumbnail
                        } />
                        <Card.Body className='text-center' >
                          <Card.Title className='fw-bold' > {product?.title}</Card.Title>
                          <Link to={`/products/${product.id}}/view`} className='btn btn-success' >View more..</Link>
                        </Card.Body>
                      </Card>

                    </div>
                  
                  ))
                  :
                  <p className='fs-5 fw-bold my-5'>Product not found!!!</p>
              }


            </div>
        }
      </div>
    </>
  )
}

export default Home