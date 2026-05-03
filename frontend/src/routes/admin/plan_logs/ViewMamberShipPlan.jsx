import React, { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import { formatDateDDMMYYYY } from '../../../helper/StringHelper';
import AxiosHelper from '../../../helper/AxiosHelper';
import { Link, useNavigate, useParams } from "react-router-dom";
import PlanStatus from '../../../components/Table/PlanStatus';
import { CURRENCY } from '../../../constant/fromConfig';

const ViewMamberShipPlan = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [planDetails, setPlanDetails] = useState(null);
    const [planLogs, setPlanLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const getPlanDetails = useCallback(async () => {
        try {
            const { data } = await AxiosHelper.getData(`mambershipPlanDetails/${id}`);
            if (data?.status === true) {
                setPlanDetails(data.data);
            } else {
                toast.error(data?.message || 'Failed to fetch plan details');
                setError(data?.message || 'Failed to fetch plan details');
            }
        } catch (error) {
            toast.error('Failed to fetch plan details');
            setError('Failed to fetch plan details');
        } finally {
            setLoading(false);
        }
    }, [id]);

    const getMembershipPlanLog = useCallback(async () => {
        try {
            const { data } = await AxiosHelper.getData(`mambershipPlanLogs/${id}`);
            if (data?.status === true) {
                setPlanLogs(data.data || []);
            } else {
                toast.error(data?.message || 'Failed to fetch plan logs');
            }
        } catch (error) {
            toast.error('Failed to fetch plan logs');
        }
    }, [id]);

    useEffect(() => {
        getPlanDetails();
        getMembershipPlanLog();
    }, [getPlanDetails, getMembershipPlanLog]);

    if (loading) {
        return (
            <div className="text-center p-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="alert alert-danger m-3" role="alert">
                {error}
            </div>
        );
    }

    return (
        <>
            <div className="row">
                <div className="col-md-12">
                    <div className="card mb-3">
                        <div className="card-header">
                            <div className="row flex-between-end">
                                <div className="col-auto align-self-center">
                                    <h5 className="mb-0" data-anchor="data-anchor">
                                        Membership Plan Details
                                    </h5>
                                </div>
                                <div className="col-auto ms-auto">
                                    <div className="mt-2" role="tablist">
                                        <Link to="/admin/dashboard" className="me-2 btn btn-sm btn-falcon-default">
                                            <i className="fa fa-home me-1"></i>
                                            <span className="d-none d-sm-inline-block ms-1">Dashboard</span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="card-body">
                            {planDetails && (
                                <div className="row">
                                    <div className="col-md-6">
                                        <div className="card h-100">
                                            <div className="card-header">
                                                <h6 className="mb-0">Plan Information</h6>
                                            </div>
                                            <div className="card-body">
                                                <div className="mb-3">
                                                    <strong>User Name:</strong> {planDetails.userName}
                                                </div>
                                                <div className="mb-3">
                                                    <strong>Plan Name:</strong> {planDetails.planName}
                                                </div>
                                                <div className="mb-3">
                                                    <strong>Plan Type:</strong> 
                                                    <span className={`badge ${planDetails.plan_type === 'paid' ? 'bg-success' : 'bg-warning'} ms-2`}>
                                                        {planDetails.plan_type}
                                                    </span>
                                                </div>
                                                <div className="mb-3">
                                                    <strong>Price:</strong> {CURRENCY}{planDetails.plan_price}
                                                </div>
                                                <div className="mb-3">
                                                    <strong>Duration:</strong> {planDetails.plan_duration} {planDetails.duration_type}
                                                </div>
                                                <div className="mb-3">
                                                    <strong>Ads Balance:</strong> {planDetails.ads_balance}
                                                </div>
                                                <div className="mb-3">
                                                    <strong>Status:</strong> 
                                                <span className={`badge ${planDetails.status === 1 ? 'bg-success' : planDetails.status === 0 ? 'bg-warning' : 'bg-danger'} ms-2`}>
                                                    {planDetails.status === 1 ? 'Active' : planDetails.status === 0 ? 'Pending' : 'Expired'}
                                                </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="col-md-6">
                                        <div className="card h-100">
                                            <div className="card-header">
                                                <h6 className="mb-0">Plan Features</h6>
                                            </div>
                                            <div className="card-body">
                                                {Object.entries(planDetails.features || {}).map(([key, feature]) => (
                                                    <div key={key} className="mb-3">
                                                        <strong>{feature.name}:</strong>
                                                        <div className="text-muted small">{feature.description}</div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="col-md-12 mt-4">
                                        <div className="card">
                                            <div className="card-header">
                                                <h6 className="mb-0">Plan Timeline</h6>
                                            </div>
                                            <div className="card-body">
                                                <div className="timeline-vertical">
                                                    <div className="timeline-item">
                                                        <div className="timeline-icon bg-success">
                                                            <i className="fas fa-check"></i>
                                                        </div>
                                                        <div className="timeline-content">
                                                            <h6>Purchase Date</h6>
                                                            <p>{planDetails.purchase_date ? formatDateDDMMYYYY(planDetails.purchase_date) : 'N/A'}</p>
                                                        </div>
                                                    </div>
                                                    <div className="timeline-item">
                                                        <div className="timeline-icon bg-danger">
                                                            <i className="fas fa-clock"></i>
                                                        </div>
                                                        <div className="timeline-content">
                                                            <h6>Expiry Date</h6>
                                                            <p>{planDetails.expiry_date ? formatDateDDMMYYYY(planDetails.expiry_date) : 'N/A'}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {planLogs && planLogs.length > 0 && (
                                <div className="row mt-4">
                                    <div className="col-md-12">
                                        <div className="card">
                                            <div className="card-header">
                                                <h6 className="mb-0">Plan Activity Logs</h6>
                                            </div>
                                            <div className="card-body">
                                                <div className="timeline-vertical">
                                                    {planLogs.map((log, index) => (
                                                        <div key={log._id} className="timeline-item">
                                                            <div className="timeline-icon bg-primary">
                                                                <i className="fas fa-history"></i>
                                                            </div>
                                                            <div className="timeline-content">
                                                                <div className="d-flex justify-content-between align-items-center mb-2">
                                                                    <h6 className="mb-0">{log.reason}</h6>
                                                                    <small className="text-muted">
                                                                        {log.timestamp ? formatDateDDMMYYYY(log.timestamp) : 'N/A'}
                                                                    </small>
                                                                </div>
                                                                <div className="card bg-light">
                                                                    <div className="card-body p-3">
                                                                        <div className="row">
                                                                            <div className="col-md-6">
                                                                                <p className="mb-1">
                                                                                    <strong>Previous Balance:</strong> {log.previousBalance}
                                                                                </p>
                                                                                <p className="mb-1">
                                                                                    <strong>Previous Expiry:</strong> {log.previousExpireDate ? formatDateDDMMYYYY(log.previousExpireDate) : 'N/A'}
                                                                                </p>
                                                                            </div>
                                                                            <div className="col-md-6">
                                                                                <p className="mb-1">
                                                                                    <strong>New Balance:</strong> {log.newBalance}
                                                                                </p>
                                                                                <p className="mb-1">
                                                                                    <strong>New Expiry:</strong> {log.newExpireDate ? formatDateDDMMYYYY(log.newExpireDate) : 'N/A'}
                                                                                </p>
                                                                            </div>
                                                                        </div>
                                                                        {log.change !== 0 && (
                                                                            <p className="mb-0 mt-2">
                                                                                <strong>Change:</strong> {log.change}
                                                                            </p>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ViewMamberShipPlan;