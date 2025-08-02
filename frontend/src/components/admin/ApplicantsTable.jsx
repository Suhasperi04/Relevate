import React from 'react';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { MoreHorizontal } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'sonner';
import { APPLICATION_API_END_POINT } from '@/utils/constant';
import { setAllApplicants } from '@/redux/applicationSlice';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const shortlistingStatus = ["Accepted", "Rejected"];

const ApplicantsTable = () => {
    const { applicants } = useSelector(store => store.application);
    const dispatch = useDispatch();
    const params = useParams();

    const statusHandler = async (status, id) => {
        try {
            const res = await axios.post(
                `${APPLICATION_API_END_POINT}/status/${id}/update`, 
                { status: status.toLowerCase() },
                { withCredentials: true }
            );
            
            if (res.data.success) {
                toast.success(res.data.message);
                // Refresh the applications after status update
                const refreshRes = await axios.get(
                    `${APPLICATION_API_END_POINT}/${params.id}/applicants`, 
                    { withCredentials: true }
                );
                dispatch(setAllApplicants(refreshRes.data.job));
            }
        } catch (error) {
            console.error('Error updating status:', error);
            toast.error(error.response?.data?.message || 'Failed to update status');
        }
    };

    if (!applicants?.applications?.length) {
        return (
            <div className="text-center py-8">
                <p className="text-gray-500">No applicants found</p>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto">
            <Table>
                <TableCaption>A list of applicants for this job</TableCaption>
                <TableHeader>
                    <TableRow>
                        <TableHead>Full Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Contact</TableHead>
                        <TableHead>Resume</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {applicants.applications.map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50">
                            <TableCell>{item?.applicant?.fullname || 'N/A'}</TableCell>
                            <TableCell>{item?.applicant?.email || 'N/A'}</TableCell>
                            <TableCell>{item?.applicant?.phoneNumber || 'N/A'}</TableCell>
                            <TableCell>
                                {item.applicant?.resume ? (
                                    <a 
                                        className="text-blue-600 hover:underline cursor-pointer" 
                                        href={item.applicant.resume} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                    >
                                        {item.applicant.resumeOriginalName || 'Download Resume'}
                                    </a>
                                ) : (
                                    <span className="text-gray-400">NA</span>
                                )}
                            </TableCell>
                            <TableCell>{item?.createdAt?.split('T')[0] || 'N/A'}</TableCell>
                            <TableCell>
                                <span 
                                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                        item.status === 'accepted' 
                                            ? 'bg-green-100 text-green-800' 
                                            : item.status === 'rejected' 
                                                ? 'bg-red-100 text-red-800' 
                                                : 'bg-yellow-100 text-yellow-800'
                                    }`}
                                >
                                    {item.status?.toUpperCase() || 'PENDING'}
                                </span>
                            </TableCell>
                            <TableCell className="text-right">
                                <Popover>
                                    <PopoverTrigger className="p-1 rounded-md hover:bg-gray-100">
                                        <MoreHorizontal className="h-4 w-4" />
                                    </PopoverTrigger>
                                    <PopoverContent className="w-32 p-2">
                                        {shortlistingStatus.map((status) => (
                                            <div 
                                                key={status}
                                                onClick={() => statusHandler(status, item.id)}
                                                className="px-3 py-1.5 text-sm rounded-md hover:bg-gray-100 cursor-pointer"
                                            >
                                                {status}
                                            </div>
                                        ))}
                                    </PopoverContent>
                                </Popover>
                            </TableCell>
                        </tr>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
};

export default ApplicantsTable;