import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaExternalLinkAlt,
  FaRegCalendarAlt,
} from "react-icons/fa";
import {
  MdOutlineAdsClick,
  MdAnalytics,
} from "react-icons/md";
import { IoCopy } from "react-icons/io5";
import { LiaCheckSolid } from "react-icons/lia";
import { CopyToClipboard } from "react-copy-to-clipboard";
import dayjs from "dayjs";

import { useStoreContext } from "../../contextApi/ContextApi";
import api from "../../api/api";
import Graph from "./Graph";

const ShortenItem = ({
  originalUrl,
  shortUrl,
  clickCount,
  createdDate,
}) => {
  const [isCopied, setIsCopied] = useState(false);
  const [analyticToggle, setAnalyticToggle] = useState(false);
  const [selectedUrl, setSelectedUrl] = useState("");
  const [loader, setLoader] = useState(false);
  const [analyticsData, setAnalyticsData] = useState([]);

  const navigate = useNavigate();
  const { token } = useStoreContext();

  const subDomain = import.meta.env.VITE_REACT_FRONT_END_URL.replace(
    /^https?:\/\//,
    ""
  );

  const analyticsHandler = (shortUrl) => {
    if (!analyticToggle) {
      setSelectedUrl(shortUrl);
    }
    setAnalyticToggle(!analyticToggle);
  };

  const fetchMyShortUrl = async () => {
    setLoader(true);
    try {
      const { data } = await api.get(
        `/api/urls/analytics/${selectedUrl}?startDate=2025-12-01T00:00:00&endDate=2026-12-07T23:59:59`,
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setAnalyticsData(data);
      setSelectedUrl("");
    } catch (error) {
      console.log(error);
      navigate("/error");
    } finally {
      setLoader(false);
    }
  };

  useEffect(() => {
    if (selectedUrl) {
      fetchMyShortUrl();
    }
  }, [selectedUrl]);

  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-5 hover:shadow-card transition-all duration-300 group">
      <div className="flex flex-col lg:flex-row justify-between gap-6">
        
        {/* Left Side: URL Info */}
        <div className="flex-1 min-w-0 flex flex-col justify-center space-y-3">
          
          {/* Short URL */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
            </div>
            <div className="min-w-0 flex-1">
              <Link
                target="_blank"
                className="text-lg font-bold text-slate-800 hover:text-primary-600 transition-colors flex items-center gap-2 truncate"
                to={`${import.meta.env.VITE_REACT_FRONT_END_URL}/s/${shortUrl}`}
              >
                {subDomain}/s/{shortUrl}
                <FaExternalLinkAlt className="text-xs text-slate-400" />
              </Link>
            </div>
          </div>

          {/* Original URL */}
          <div className="ml-[52px] flex items-center">
             <p className="text-slate-500 text-sm truncate max-w-[90%] lg:max-w-xl" title={originalUrl}>
               {originalUrl}
             </p>
          </div>

          {/* Metadata */}
          <div className="flex items-center gap-6 pt-2 ml-[52px]">
            <div className="flex items-center gap-1.5 text-sm font-medium text-slate-600 bg-slate-50 px-2.5 py-1 rounded-md">
              <MdOutlineAdsClick className="text-primary-500 text-base" />
              <span>{clickCount} {clickCount === 1 ? 'click' : 'clicks'}</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm font-medium text-slate-600">
              <FaRegCalendarAlt className="text-slate-400 text-base" />
              <span>{dayjs(createdDate).format("MMM DD, YYYY")}</span>
            </div>
          </div>

        </div>

        {/* Right Side: Actions */}
        <div className="flex flex-row lg:flex-col justify-end lg:justify-center items-center gap-3 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-slate-100 lg:pl-6">
          <CopyToClipboard
            onCopy={() => {
              setIsCopied(true);
              setTimeout(() => setIsCopied(false), 2000);
            }}
            text={`${import.meta.env.VITE_REACT_FRONT_END_URL}/s/${shortUrl}`}
          >
            <button className="w-full lg:w-32 flex items-center justify-center gap-2 bg-white border border-slate-200 hover:border-primary-500 hover:bg-primary-50 text-slate-700 hover:text-primary-600 font-medium py-2 px-4 rounded-xl transition-all">
              {isCopied ? <LiaCheckSolid className="text-lg text-green-500" /> : <IoCopy className="text-lg" />}
              <span>{isCopied ? "Copied" : "Copy"}</span>
            </button>
          </CopyToClipboard>

          <button
            onClick={() => analyticsHandler(shortUrl)}
            className={`w-full lg:w-32 flex items-center justify-center gap-2 font-medium py-2 px-4 rounded-xl transition-all border ${
              analyticToggle 
                ? "bg-slate-800 text-white border-slate-800 hover:bg-slate-700" 
                : "bg-white border-slate-200 hover:border-slate-800 hover:bg-slate-50 text-slate-700 hover:text-slate-900"
            }`}
          >
            <MdAnalytics className="text-lg" />
            <span>Stats</span>
          </button>
        </div>

      </div>

      {/* Analytics Section Expandable */}
      {analyticToggle && (
        <div className="mt-6 pt-6 border-t border-slate-100 animate-slide-up">
          <div className="h-64 relative bg-slate-50 rounded-xl p-4">
            {loader ? (
              <div className="absolute inset-0 flex flex-col justify-center items-center">
                <svg className="animate-spin h-8 w-8 text-primary-500 mb-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <p className="text-sm font-medium text-slate-500">Loading stats...</p>
              </div>
            ) : analyticsData.length === 0 ? (
              <div className="absolute inset-0 flex flex-col justify-center items-center">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-3 shadow-sm">
                  <MdOutlineAdsClick className="text-slate-400 text-xl" />
                </div>
                <h4 className="text-slate-800 font-medium mb-1">No clicks yet</h4>
                <p className="text-sm text-slate-500 text-center max-w-xs">
                  Share this link to see analytics data.
                </p>
              </div>
            ) : (
              <Graph graphData={analyticsData} />
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ShortenItem;