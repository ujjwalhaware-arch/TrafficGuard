import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { generateTrackingId } from '../../types/citizenReportTypes';
import { AlertTriangle, MapPin, Camera, Send, CheckCircle, Search, LogOut, ShieldAlert } from 'lucide-react';
export const CitizenReportPage = ({ locations, onReportSubmit, myReports }) => {
    const { user, logout } = useAuth();
    const [selectedLocation, setSelectedLocation] = useState('');
    const [incidentType, setIncidentType] = useState('');
    const [severity, setSeverity] = useState('');
    const [description, setDescription] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submittedReport, setSubmittedReport] = useState(null);
    const [attachedFile, setAttachedFile] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };
    const handleDragLeave = (e) => {
        e.preventDefault();
        setIsDragging(false);
    };
    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setAttachedFile(e.dataTransfer.files[0]);
        }
    };
    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setAttachedFile(e.target.files[0]);
        }
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedLocation || !incidentType || !severity || !description)
            return;
        setIsSubmitting(true);
        let base64Photo = undefined;
        if (attachedFile) {
            base64Photo = await new Promise((resolve) => {
                const reader = new FileReader();
                reader.onloadend = () => resolve(reader.result);
                reader.readAsDataURL(attachedFile);
            });
        }
        // Simulate API delay
        setTimeout(() => {
            const loc = locations.find(l => l.id === selectedLocation);
            if (!loc) {
                setIsSubmitting(false);
                return;
            }
            const trackingId = generateTrackingId();
            const newReportData = {
                locationId: loc.id,
                locationName: loc.name,
                type: incidentType,
                severity: severity,
                description,
                citizenName: user?.displayName || 'Citizen',
                assignedZone: loc.zone,
                photoUrl: base64Photo,
            };
            // Call parent handler to update main app state
            onReportSubmit(newReportData);
            // Create a local display copy for the success screen
            const newReport = {
                ...newReportData,
                id: `cr-${Date.now()}`,
                trackingId,
                status: 'Assigned',
                assignedInspector: `Insp. ${loc.zone} Zone`,
                timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }),
            };
            setSubmittedReport(newReport);
            setIsSubmitting(false);
            // Reset form
            setSelectedLocation('');
            setIncidentType('');
            setSeverity('');
            setDescription('');
            setAttachedFile(null);
        }, 1500);
    };
    const handleReportAnother = () => {
        setSubmittedReport(null);
    };
    return (<div className="min-h-screen bg-[#050b18] text-slate-300 font-sans flex flex-col">
      {/* Citizen Header */}
      <header className="bg-[#0f172a] border-b border-slate-800 p-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <ShieldAlert size={22} className="text-white"/>
          </div>
          <div>
            <h1 className="text-lg font-bold text-white tracking-wide">Nagpur Traffic Safety</h1>
            <p className="text-xs text-emerald-400 font-medium">Citizen Reporting Portal</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 text-sm bg-slate-800/50 px-3 py-1.5 rounded-full border border-slate-700">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Welcome, {user?.displayName}</span>
          </div>
          <button onClick={logout} className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors border border-slate-700">
            <LogOut size={16}/>
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Form or Success Screen */}
        <div className="lg:col-span-8 space-y-6">
          {submittedReport ? (<div className="bg-[#0f172a] border border-emerald-500/30 rounded-xl p-8 flex flex-col items-center justify-center text-center shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-teal-500"></div>
              
              <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mb-6">
                <CheckCircle size={40} className="text-emerald-400"/>
              </div>
              
              <h2 className="text-2xl font-bold text-white mb-2">Report Submitted Successfully</h2>
              <p className="text-slate-400 mb-8 max-w-md">
                Thank you for helping keep Nagpur safe. Your report has been automatically routed to the nearest Traffic Inspector for immediate action.
              </p>

              <div className="bg-[#1e293b] rounded-lg p-6 w-full max-w-md text-left border border-slate-700 mb-8">
                <div className="flex justify-between items-center mb-4 pb-4 border-b border-slate-700">
                  <span className="text-slate-400 text-sm">Tracking ID</span>
                  <span className="text-emerald-400 font-mono font-bold text-lg">{submittedReport.trackingId}</span>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-slate-400 text-sm">Location</span>
                    <span className="text-slate-200 text-sm font-medium">{submittedReport.locationName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 text-sm">Incident Type</span>
                    <span className="text-slate-200 text-sm font-medium">{submittedReport.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 text-sm">Assigned To</span>
                    <span className="text-blue-400 text-sm font-medium">{submittedReport.assignedInspector}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 text-sm">Status</span>
                    <span className="bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded text-xs font-semibold uppercase tracking-wide">
                      {submittedReport.status}
                    </span>
                  </div>
                </div>
              </div>

              <button onClick={handleReportAnother} className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-2.5 rounded-lg font-medium transition-colors border border-slate-600">
                Report Another Incident
              </button>
            </div>) : (<div className="bg-[#0f172a] border border-slate-800 rounded-xl p-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-emerald-700"></div>
              
              <div className="flex items-center gap-3 mb-6">
                <AlertTriangle className="text-emerald-500"/>
                <h2 className="text-xl font-bold text-white">Report a Traffic Incident</h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Location */}
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                    <MapPin size={16} className="text-slate-400"/>
                    Incident Location <span className="text-red-400">*</span>
                  </label>
                  <select required value={selectedLocation} onChange={(e) => setSelectedLocation(e.target.value)} className="w-full bg-[#1e293b] border border-slate-700 text-slate-200 rounded-lg p-3 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all">
                    <option value="" disabled>Select nearest junction or landmark</option>
                    {locations.map(loc => (<option key={loc.id} value={loc.id}>{loc.name} ({loc.zone} Zone)</option>))}
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Type */}
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-300">Incident Type <span className="text-red-400">*</span></label>
                    <select required value={incidentType} onChange={(e) => setIncidentType(e.target.value)} className="w-full bg-[#1e293b] border border-slate-700 text-slate-200 rounded-lg p-3 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all">
                      <option value="" disabled>Select type</option>
                      <option value="Accident">Accident / Collision</option>
                      <option value="Illegal Parking">Illegal Parking</option>
                      <option value="Heavy Congestion">Heavy Traffic Jam</option>
                      <option value="Road Obstruction">Road Obstruction</option>
                      <option value="Signal Failure">Signal Failure</option>
                    </select>
                  </div>

                  {/* Severity */}
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-300">Severity <span className="text-red-400">*</span></label>
                    <select required value={severity} onChange={(e) => setSeverity(e.target.value)} className="w-full bg-[#1e293b] border border-slate-700 text-slate-200 rounded-lg p-3 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all">
                      <option value="" disabled>Select severity</option>
                      <option value="Critical">Critical (Immediate Help Needed)</option>
                      <option value="High">High (Major Disruption)</option>
                      <option value="Medium">Medium (Moderate Issue)</option>
                      <option value="Low">Low (Minor Issue)</option>
                    </select>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-300">Detailed Description <span className="text-red-400">*</span></label>
                  <textarea required value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe the situation... (e.g., 'Two trucks collided blocking the left lane, ambulance needed.')" rows={4} className="w-full bg-[#1e293b] border border-slate-700 text-slate-200 rounded-lg p-3 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all resize-none"></textarea>
                </div>

                {/* Photo Upload */}
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-300">Attach Photo (Optional)</label>
                  
                  {!attachedFile ? (<label onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop} className={`border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center text-slate-500 hover:bg-[#1e293b] transition-colors cursor-pointer group ${isDragging ? 'border-emerald-500 bg-emerald-500/10' : 'border-slate-700'}`}>
                      <input type="file" accept="image/png, image/jpeg" className="hidden" onChange={handleFileChange}/>
                      <Camera size={24} className={`mb-2 transition-colors ${isDragging ? 'text-emerald-500' : 'group-hover:text-emerald-400'}`}/>
                      <span className="text-sm">{isDragging ? 'Drop image here' : 'Click to upload or drag and drop'}</span>
                      <span className="text-xs text-slate-600 mt-1">PNG, JPG up to 5MB</span>
                    </label>) : (<div className="border border-emerald-500/30 bg-emerald-500/10 rounded-lg p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-emerald-500/20 rounded flex items-center justify-center text-emerald-400">
                          <Camera size={20}/>
                        </div>
                        <div>
                          <p className="text-sm text-slate-200 font-medium truncate max-w-[200px] sm:max-w-xs">{attachedFile.name}</p>
                          <p className="text-xs text-slate-400">{(attachedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                        </div>
                      </div>
                      <button type="button" onClick={() => setAttachedFile(null)} className="text-slate-400 hover:text-red-400 p-2 transition-colors">
                        Remove
                      </button>
                    </div>)}
                </div>

                {/* Submit */}
                <button type="submit" disabled={isSubmitting || !selectedLocation || !incidentType || !severity || !description} className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold py-3.5 rounded-lg shadow-lg shadow-emerald-900/50 flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
                  {isSubmitting ? (<div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>) : (<>
                      <Send size={18}/>
                      <span>Submit Official Report</span>
                    </>)}
                </button>
              </form>
            </div>)}
        </div>

        {/* Right Column: My Reports */}
        <div className="lg:col-span-4">
          <div className="bg-[#0f172a] border border-slate-800 rounded-xl shadow-xl h-full flex flex-col max-h-[800px]">
            <div className="p-4 border-b border-slate-800 flex items-center justify-between">
              <h3 className="font-bold text-white flex items-center gap-2">
                <Search size={16} className="text-emerald-500"/>
                My Recent Reports
              </h3>
              <span className="bg-slate-800 text-slate-400 px-2 py-0.5 rounded text-xs font-medium">
                {myReports.length} total
              </span>
            </div>

            <div className="p-4 flex-1 overflow-y-auto space-y-3 custom-scrollbar">
              {myReports.length === 0 ? (<div className="h-full flex flex-col items-center justify-center text-slate-500 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center">
                    <AlertTriangle size={20} className="text-slate-600"/>
                  </div>
                  <p className="text-sm">No reports submitted yet.</p>
                </div>) : (myReports.map(report => (<div key={report.id} className="bg-[#1e293b] border border-slate-700/50 rounded-lg p-3 hover:border-slate-600 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">{report.trackingId}</span>
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${report.status === 'Resolved' ? 'bg-slate-800 text-slate-400' :
                report.status === 'In Progress' ? 'bg-blue-500/20 text-blue-400' :
                    report.status === 'Assigned' ? 'bg-amber-500/20 text-amber-400' :
                        'bg-slate-700 text-slate-300'}`}>
                        {report.status}
                      </span>
                    </div>
                    <h4 className="text-sm font-semibold text-slate-200">{report.type}</h4>
                    <p className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                      <MapPin size={12}/> {report.locationName}
                    </p>
                    <p className="text-xs text-slate-500 mt-2">{report.timestamp}</p>
                  </div>)))}
            </div>
          </div>
        </div>

      </main>
    </div>);
};
