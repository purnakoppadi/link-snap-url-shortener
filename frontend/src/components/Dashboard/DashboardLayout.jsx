import React, { useState } from "react";
import Graph from "./Graph";
import { useStoreContext } from "../../contextApi/contextApi";
import {
  useFetchMyShortUrls,
  useFetchTotalClicks,
} from "../../hooks/useQuery";
import ShortenPopUp from "./ShortenPopUp";
import ShortenUrlList from "./ShortenUrlList";
import { FaLink } from "react-icons/fa";
import Loader from "../Loader";
import { useNavigate } from "react-router-dom";

const DashboardLayout = () => {
  const { token } = useStoreContext();
  const [shortenPopUp, setShortenPopUp] = useState(false);

  const {
    isLoading: clickLoader,
    data: totalClicks = [],
  } = useFetchTotalClicks(token);
   
  const navigate = useNavigate();
  const {
    isLoading: urlLoader,
    data: myShortenUrls = [],
    refetch,
  } = useFetchMyShortUrls(token);

  const loader = clickLoader || urlLoader;
  
  // Calculate total clicks for stats
  const totalClicksCount = totalClicks.reduce((acc, curr) => acc + curr.count, 0);

  return (
    <div className="min-h-screen bg-background">
      {loader ? (
        <Loader />
      ) : (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
          
          {/* Header Section */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
              <p className="text-sm text-slate-500 mt-1">Manage and track your shortened links</p>
            </div>
            <button
              className="bg-btnColor hover:bg-btnHover transition-colors px-6 py-2.5 rounded-xl text-white font-medium shadow-sm flex items-center justify-center gap-2 whitespace-nowrap"
              onClick={() => setShortenPopUp(true)}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Create Short URL
            </button>
          </div>

          {/* Stats & Graph Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 flex flex-col gap-4">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-center flex-1">
                <h3 className="text-sm font-medium text-slate-500 mb-2">Total Links</h3>
                <p className="text-4xl font-bold text-slate-800">{myShortenUrls.length}</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-center flex-1">
                <h3 className="text-sm font-medium text-slate-500 mb-2">Total Clicks</h3>
                <p className="text-4xl font-bold text-btnColor">{totalClicksCount}</p>
              </div>
            </div>

            <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Click Analytics</h3>
              <div className="h-72 relative">
                {totalClicks.length === 0 && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm z-10 rounded-xl">
                    <p className="text-slate-800 font-medium text-lg mb-1">
                      No Data For This Time Period
                    </p>
                    <p className="text-sm text-slate-500 text-center max-w-sm">
                      Share your short links to view where your engagements are coming from.
                    </p>
                  </div>
                )}
                <Graph graphData={totalClicks} />
              </div>
            </div>
          </div>

          {/* Short URL List Section */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-lg font-semibold text-slate-800">Your Links</h3>
            </div>
            <div className="p-6">
              {myShortenUrls.length === 0 ? (
                <div className="text-center py-16">
                  <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FaLink className="text-primary-500 text-2xl" />
                  </div>
                  <h3 className="text-lg font-medium text-slate-900 mb-2">No links created yet</h3>
                  <p className="text-slate-500 mb-6">Create your first short link to start tracking its performance.</p>
                  <button
                    className="bg-white border border-slate-200 hover:border-slate-300 text-slate-700 px-4 py-2 rounded-lg font-medium shadow-sm transition-all"
                    onClick={() => setShortenPopUp(true)}
                  >
                    Create a link
                  </button>
                </div>
              ) : (
                <ShortenUrlList data={myShortenUrls} />
              )}
            </div>
          </div>
        </div>
      )}

      {/* Shorten Popup */}
      <ShortenPopUp
        refetch={refetch}
        open={shortenPopUp}
        setOpen={setShortenPopUp}
      />
    </div>
  );
};

export default DashboardLayout;