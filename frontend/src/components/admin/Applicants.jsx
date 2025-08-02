import React, { useEffect } from 'react'
import Navbar from '../shared/Navbar'
import ApplicantsTable from './ApplicantsTable'
import { Button } from '../ui/button'
import { Download, ChevronDown } from 'lucide-react'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import axios from 'axios';
import { APPLICATION_API_END_POINT } from '@/utils/constant';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setAllApplicants } from '@/redux/applicationSlice';
import { toast } from 'sonner';

const Applicants = () => {
    const params = useParams();
    const dispatch = useDispatch();
    const {applicants} = useSelector(store=>store.application);

    useEffect(() => {
        const fetchAllApplicants = async () => {
            try {
                const res = await axios.get(`${APPLICATION_API_END_POINT}/${params.id}/applicants`, { withCredentials: true });
                dispatch(setAllApplicants(res.data.job));
            } catch (error) {
                console.log(error);
            }
        }
        fetchAllApplicants();
    }, []);

    // Handle download all applicants
    const handleDownloadAll = () => {
        const allApplicants = applicants?.applications?.map(app => app.id) || [];
        downloadCSV(allApplicants, 'all');
    };

    // Handle download accepted applicants only
    const handleDownloadAccepted = () => {
        const acceptedApplicants = applicants?.applications
            ?.filter(app => app.status === 'accepted')
            ?.map(app => app.id) || [];
        
        if (acceptedApplicants.length === 0) {
            toast.error("No accepted applicants found");
            return;
        }
        
        downloadCSV(acceptedApplicants, 'accepted');
    };

    // Download CSV function
    const downloadCSV = (applicantIds, type) => {
        if (applicantIds.length === 0) {
            toast.error("No applicants to download");
            return;
        }

        const selectedData = applicants?.applications?.filter(app => 
            applicantIds.includes(app.id)
        ) || [];

        if (selectedData.length === 0) {
            toast.error("No data to download");
            return;
        }

        // Create CSV content
        const headers = ['Full Name', 'Email', 'Phone Number', 'Resume', 'Application Date', 'Status'];
        const csvContent = [
            headers.join(','),
            ...selectedData.map(app => [
                `"${app.applicant?.fullname || ''}"`,
                `"${app.applicant?.email || ''}"`,
                `"${app.applicant?.phoneNumber || ''}"`,
                `"${app.applicant?.resumeOriginalName || 'NA'}"`,
                `"${app.createdAt?.split('T')[0] || ''}"`,
                `"${app.status || ''}"`
            ].join(','))
        ].join('\n');

        // Create and download file
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `applicants_${type}_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        toast.success(`Downloaded ${selectedData.length} ${type} applicant(s) data`);
    };

    return (
        <div className="pt-16">
            <Navbar />
            <div className='max-w-7xl mx-auto'>
                <div className='flex items-center justify-between my-5'>
                    <h1 className='font-bold text-xl'>Applicants {applicants?.applications?.length}</h1>
                    <div className='flex items-center gap-4'>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button 
                                    variant="outline"
                                    className="flex items-center gap-2"
                                >
                                    <Download className="w-4 h-4" />
                                    Download Options
                                    <ChevronDown className="w-4 h-4" />
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-48">
                                <div className="space-y-2">
                                    <button
                                        onClick={handleDownloadAccepted}
                                        className="w-full text-left px-3 py-2 rounded-md hover:bg-gray-100 text-sm font-medium"
                                    >
                                        Download Accepted Only
                                    </button>
                                    <button
                                        onClick={handleDownloadAll}
                                        className="w-full text-left px-3 py-2 rounded-md hover:bg-gray-100 text-sm font-medium"
                                    >
                                        Download All Applicants
                                    </button>
                                </div>
                            </PopoverContent>
                        </Popover>
                    </div>
                </div>
                <ApplicantsTable />
            </div>
        </div>
    )
}

export default Applicants