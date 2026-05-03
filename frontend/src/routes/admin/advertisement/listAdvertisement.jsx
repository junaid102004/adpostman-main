import React, { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import AxiosHelper from '../../../helper/AxiosHelper';
import Swal from 'sweetalert2'
import { formatDateDDMMYYYY, getDeleteConfig } from '../../../helper/StringHelper';
import Status from '../../../components/Table/Status';
import Action from '../../../components/Table/Action';
import { CloseButton, Modal } from 'react-bootstrap';
import withReactContent from 'sweetalert2-react-content';
import PermissionBlock from '../../../components/PermissionBlock';
import {  PRICETYPE } from '../../../constant/fromConfig';
import Featured from '../../../components/Featured';
import { toast } from 'react-toastify';

const MySwal = withReactContent(Swal)

const listAdvertisement = () => {
    const navigate = useNavigate();
    const [data, setData] = useState({ count: 0, record: [], totalPages: 0, pagination: [] });
    const [showView, setShowView] = useState(false);
    const [param, setParam] = useState({ limit: 10, pageNo: 1, query: "", orderBy: 'createdAt', orderDirection: -1 })
    const [initialValues, setInitialValues] = useState({
        uniqueId            : "",
        category_id         : "",
        country_id          : "",
        pricing             : "",
        state_id            : "",
        city_id             : "",
        owner_id            : "",
        ad_label            : "",
        price               : 0,
        price_type          : "",
        price_unit          : "",
        currency            : "",
        minPrice            : 0,
        maxPrice            : 0,
        description         : "",
        advertisement_tag   : "",
        local_url           : "",
        image               : "",
        attachments         : "",
        video               : "",
        title               : "",
        condition           : "",
        hour_type           : "",
        opening_hours       : "",
        status              : "",
        is_feature          : "",
        createdAt           : "",
    });

    // ********************************* For Getting Data **************************************

    // get Table Data 
    const getDataForTable = useCallback(async () => {
        const { data } = await AxiosHelper.getData("advertisement-datatable", param);
       
        if (data?.status === true) {
            let { count, totalPages, record, pagination } = data?.data
           
            setData({ count, totalPages, record, pagination })
        } else {
            toast.error(data?.message);
        }
    }, [param])

    const handelSort = (event) => {
        var orderBy = event.target.attributes.getNamedItem('data-sort').value;
        if (param?.orderBy !== orderBy) {
            setParam({ ...param, orderBy })
        } else {
            setParam({ ...param, orderDirection: param?.orderDirection * -1 })
        }
    }

    const handelPageChange = (pageNo) => { setParam({ ...param, pageNo }) }

    useEffect(() => { getDataForTable() }, [param])


    // For Delete ...............................................................
    const deleteData = async (event) => {
        var { isConfirmed } = await MySwal.fire(getDeleteConfig({}))
        if (isConfirmed) {
            var { id } = JSON.parse(event.target.attributes.getNamedItem('main-data').value);
            var { data } = await AxiosHelper.deleteData(`delete-record/advertisements/${id}`);
            if (data?.status === true) {
                getDataForTable()
                toast.success(data?.message);
            } else {
                toast.error(data?.message);
            }
        }
    }

    const viewData = async (event) => {
        var data = JSON.parse(event.target.attributes.getNamedItem('main-data').value);
        navigate(`/admin/advertisement/view/${data.slug}`)
    }

    const dropList = [
        {
            name: "View",
            module_id: "Advertisement",
            onClick: viewData
        },
        {
            name: "Edit",
            module_id: "Advertisement",
            action:'edit',
            onClick: (event) => {
                var data = JSON.parse(event.target.attributes.getNamedItem('main-data').value);
                navigate(`/admin/advertisement/edit/${data._id}`)
            }
        },
        {
            name: "Delete",
            module_id: "Advertisement",
            action:'delete',
            onClick: deleteData,
            className: "text-danger"
        },
    ]
    return (
        <div>
            <div className="row">
                <div className="col-md-12">
                    <div className="card mb-3">
                        <div className="card-header">
                            <div className="row flex-between-end">
                                <div className="col-auto align-self-center">
                                    <h5 className="mb-0" data-anchor="data-anchor">Advertisement</h5>
                                </div>
                                <div className="col-auto ms-auto">
                                    <div className="mt-2" role="tablist">
                                        <Link to={`/admin/dashboard`} className="me-2 btn btn-sm btn-falcon-default">
                                            <i className="fa fa-home me-1"></i>
                                            <span className="d-none d-sm-inline-block ms-1">Dashboard</span>
                                        </Link>
                                        <PermissionBlock module={'Advertisement'} action={'add'}>
                                            <Link to={`/admin/advertisement/add`}>
                                                <button className="btn btn-sm btn-falcon-default">
                                                    <i className="fa fa-plus me-1"></i>
                                                    Add Advertisement
                                                </button>
                                            </Link>
                                        </PermissionBlock>
                                    </div>
                                </div>
                            </div>
                        </div>


                        <div className="card-body pt-0">
                            <div className="row  justify-content-between mb-3">
                                <div className="col-md-6 d-flex">
                                    <span className='pe-2'>Show</span>
                                    <select className="w-auto form-select form-select-sm" onChange={(e) => setParam({ ...param, limit: e.target.value })} >
                                        {[10, 20, 50].map((row) => <option key={row} value={row}>{row}</option>)}
                                    </select>
                                    <span className='ps-1'>entries</span>
                                </div>
                                <div className="col-lg-4 col-md-6">
                                    <div className="position-relative input-group">
                                        <input placeholder="Search..." onChange={(e) => setParam({ ...param, query: e.target.value, pageNo: 1 })} type="search" id="search" className="shadow-none form-control form-control-sm" />
                                        <span className="bg-transparent input-group-text">
                                            <div className="fa fa-search text-primary"></div>
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="tab-content">
                                <div id="tableExample2" data-list="">
                                    <div className="table-responsive1 ">
                                        <table className="table table-bordered table-striped fs--1 mb-0">
                                            <thead className="bg-200 text-900">
                                                <tr>
                                                    <th>Image</th>
                                                    <th onClick={handelSort} className={`sort ${param?.orderBy === "title" && (param?.label === 1 ? 'asc' : 'desc')}`} data-sort="title">Title</th>
                                                    <th onClick={handelSort} className={`sort ${param?.orderBy === "price" && (param?.name === 1 ? 'asc' : 'desc')}`} data-sort="price">Price</th>
                                                    <th>Owner</th>
                                                    <th>Status</th>
                                                    <th onClick={handelSort} className={`sort ${param?.orderBy === "createdAt" && (param?.createdAt === 1 ? 'asc' : 'desc')}`} data-sort="createdAt">Created At</th>
                                                    <th>Action</th>
                                                </tr>
                                            </thead>
                                            <tbody className="list">
                                                {data?.record && data?.record.map((row, i) => {
                                                    return (
                                                        <tr key={i}>
                                                            <td> 
                                                                <div className='position-relative'>
                                                                    <img src={row.image?.[0]} data-dz-thumbnail="data-dz-thumbnail"  alt="" width={100} />
                                                                    <Featured Classes='position-absolute top-0 start-0' status={row.is_feature}></Featured>
                                                                </div>
                                                            </td>
                                                            <td className="fw-bold text-primary cursor-pointer" main-data={JSON.stringify(row)} onClick={viewData}>{row?.title} <br/> ({row?.category_id?.name})</td>
                                                            <td>{row.pricing == 'single' ? row.price:[row.minPrice + " To " + row.maxPrice]}<br/><strong className='text-danger'>({PRICETYPE.find(type => type.id === row.price_type)?.name || ''})</strong> </td>
                                                            <td>{row.owner_id?.name} </td>
                                                            <td><Status table='advertisements' status={row.status} data_id={row._id} /></td>
                                                            <td>{formatDateDDMMYYYY(row.createdAt)}</td> 
                                                            <td><Action dropList={dropList} data={row} /></td>
                                                        </tr>
                                                    )
                                                })}
                                                {data?.record.length === 0 && <tr><td colSpan="100" className='text-danger text-center'>No data availabel..</td></tr>}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>

                                <div className="row align-items-center mt-3">
                                    <div className="col">
                                        <p className="mb-0 fs--1">
                                            <span className="d-none d-sm-inline-block" data-list-info="data-list-info">{(param.pageNo - 1) * param.limit + 1} to {param.pageNo * param.limit > data?.count ? data?.count : param.pageNo * param.limit} of {data?.count}</span>
                                            <span className="d-none d-sm-inline-block"> </span>
                                        </p>
                                    </div>
                                    <div className="col-auto">
                                        <div className="d-flex justify-content-center align-items-center">
                                            <button type="button" dd="disabled" className=" btn btn-falcon-default btn-sm" onClick={() => handelPageChange(1)}>
                                                <span className="fas fa-chevron-left" />
                                            </button>
                                            <ul className="pagination mb-0 mx-1">
                                                {data?.pagination.map((row, i) => {
                                                    return (
                                                        <li key={row}>
                                                            <button onClick={() => handelPageChange(row)} type="button" className={`page me-1 btn btn-sm ${row === data?.pageNo ? "btn-primary" : "btn-falcon-default"}`}>
                                                                {row}
                                                            </button>
                                                        </li>
                                                    )
                                                })}
                                            </ul>
                                            <button type="button" className="btn btn-falcon-default btn-sm" onClick={() => handelPageChange(data?.totalPages)}>
                                                <span className="fas fa-chevron-right"> </span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            <Modal
                size="lg"
                show={showView}
                centered={true}
                onHide={() => setShowView(false)}
                aria-labelledby="example-modal-sizes-title-lg"
            >
                <Modal.Header>
                    <Modal.Title id="example-modal-sizes-title-lg">
                        View Advertisement ({initialValues?.uniqueId})
                    </Modal.Title>
                    <CloseButton onClick={() => setShowView(false)} />
                </Modal.Header>
                <Modal.Body>
                <ul className="list-group">
                    <li className="list-group-item text-center">
                        <img src={initialValues?.image?.[0]} alt="Thumbnail" className="img-fluid" width={250} />
                    </li>
                    <li className="list-group-item d-flex justify-content-between align-items-center">
                        <label className="fs--1 mb-0">Condition</label>
                        <span className="fs--1 text-muted">{initialValues?.condition?.name}</span>
                    </li>
                    <li className="list-group-item d-flex justify-content-between align-items-center">
                        <label className="fs--1 mb-0">Title</label>
                        <span className="fs--1 text-muted">{initialValues?.title} </span>
                    </li>
                    <li className="list-group-item d-flex justify-content-between align-items-center">
                        <label className="fs--1 mb-0">Owner Name</label>
                        <span className="fs--1 text-muted">{initialValues?.owner_id?.name} </span>
                    </li>
                    <li className="list-group-item d-flex justify-content-between align-items-center">
                        <label className="fs--1 mb-0">Label</label>
                        <span className="fs--1 text-muted">{initialValues?.ad_label?.name} </span>
                    </li>
                    <li className="list-group-item d-flex justify-content-between align-items-center">
                        <label className="fs--1 mb-0">Video Url</label>
                        <span className="fs--1 text-muted">{initialValues?.video} </span>
                    </li>
                    <li className="list-group-item d-flex justify-content-between align-items-center">
                        <label className="fs--1 mb-0">Price</label>
                        <span className="fs--1 text-muted">
                        {initialValues.pricing == 'single' ? initialValues.price:[initialValues.minPrice + " To " + initialValues.maxPrice]}<br/><strong className='text-danger'>({PRICETYPE.find(type => type.id === initialValues.price_type)?.name || ''})</strong>
                         </span>
                    </li>
                    <li className="list-group-item d-flex justify-content-between align-items-center">
                        <label className="fs--1 mb-0">Tags</label>
                        <ul >
                        {initialValues?.advertisement_tag && initialValues?.advertisement_tag.map((item) => (
                            <li key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
                                <label className="fs--1 mb-0">{item.name}</label>
                            </li>
                            ))}
                        </ul>
                    </li>
                    <li className="list-group-item d-flex justify-content-between align-items-center">
                        <label className="fs--1 mb-0">Cateogry</label>
                        <span className="fs--1 text-muted">{initialValues?.category_id?.name} </span>
                    </li>
           
                    <li className="list-group-item d-flex justify-content-between align-items-center">
                        <label className="fs--1 mb-0">Description</label>
                        <span className="fs--1">{initialValues?.description}</span>
                    </li>
            
                    <li className="list-group-item d-flex justify-content-between align-items-center">
                        <label className="fs--1 mb-0">Status</label>
                        <Status table='admins' status={initialValues?.status} data_id={initialValues._id} />
                    
                    </li>
                
                    <li className="list-group-item d-flex justify-content-between align-items-center">
                        <label className="fs--1 mb-0">Created At</label>
                        <span className="fs--1 text-muted">{formatDateDDMMYYYY(initialValues?.createdAt)}</span>
                    </li>
                </ul>
                </Modal.Body>
            </Modal>
        </div >
    )
}

export default listAdvertisement
