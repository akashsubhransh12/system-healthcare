import { Terminal, Database, Server, BarChart3, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../lib/utils';

export default function DevOpsSection() {
    const [activeTab, setActiveTab] = useState<'terraform' | 'monitoring'>('terraform');

    const terraformCode = `# Google Cloud Platform Infrastructure
provider "google" {
  project = "nexusmed-ai-project"
  region  = "us-central1"
}

resource "google_compute_instance" "nexus_server" {
  name         = "nexusmed-ai-instance"
  machine_type = "e2-medium"
  zone         = "us-central1-a"

  boot_disk {
    initialize_params {
      image = "debian-cloud/debian-11"
    }
  }

  network_interface {
    network = "default"
    access_config {}
  }

  metadata_startup_script = <<-EOT
    #!/bin/bash
    sudo apt-get update
    sudo apt-get install -y docker.io prometheus-node-exporter
    # Cloud Run deployment script here
  EOT
}`;

    const monitoringConfig = `# Prometheus Configuration
global:
  scrape_interval: 15s

scrape_configs:
  - job_name: 'nexus-api'
    static_configs:
      - targets: ['localhost:3000']

# Grafana Dashboard (Partial JSON)
{
  "panels": [
    {
      "title": "API Latency",
      "type": "graph",
      "targets": [{ "expr": "http_request_duration_seconds" }]
    }
  ]
}`;

    return (
        <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-800">
            <div className="flex border-b border-slate-800">
                <button 
                    onClick={() => setActiveTab('terraform')}
                    className={cn(
                        "flex-1 py-5 flex items-center justify-center gap-2 text-[10px] font-bold tracking-widest uppercase transition-all",
                        activeTab === 'terraform' ? "bg-slate-800 text-blue-400" : "text-slate-500 hover:text-slate-300"
                    )}
                >
                    <Server size={16} /> Infrastructure Definition
                </button>
                <button 
                     onClick={() => setActiveTab('monitoring')}
                    className={cn(
                        "flex-1 py-5 flex items-center justify-center gap-2 text-[10px] font-bold tracking-widest uppercase transition-all",
                        activeTab === 'monitoring' ? "bg-slate-800 text-purple-400" : "text-slate-500 hover:text-slate-300"
                    )}
                >
                    <BarChart3 size={16} /> Cluster Monitoring
                </button>
            </div>

            <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                        <Terminal size={14} /> Root / dev / ops / {activeTab}.yml
                    </div>
                    <div className="flex gap-1">
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-800" />
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-800" />
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-800" />
                    </div>
                </div>
                
                <div className="relative group">
                    <pre className="p-6 bg-slate-950 rounded-2xl border border-slate-800 font-mono text-[11px] overflow-x-auto text-blue-300/80 leading-relaxed shadow-inner">
                        <code>{activeTab === 'terraform' ? terraformCode : monitoringConfig}</code>
                    </pre>
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="px-2 py-1 bg-slate-800 text-[10px] text-slate-400 rounded border border-slate-700">COPY</button>
                    </div>
                </div>

                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="p-5 rounded-2xl bg-slate-800/50 border border-slate-800 flex flex-col gap-3">
                        <div className="flex items-center justify-between">
                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Network Latency</p>
                            <span className="text-xs font-mono text-green-400">42ms</span>
                        </div>
                        <div className="h-1 bg-slate-700 rounded-full overflow-hidden">
                            <div className="w-[42%] h-full bg-green-400"></div>
                        </div>
                    </div>
                    <div className="p-5 rounded-2xl bg-slate-800/50 border border-slate-800 flex flex-col gap-3">
                        <div className="flex items-center justify-between">
                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">CPU Efficiency</p>
                            <span className="text-xs font-mono text-blue-400">14.2%</span>
                        </div>
                        <div className="h-1 bg-slate-700 rounded-full overflow-hidden">
                            <div className="w-[14%] h-full bg-blue-400"></div>
                        </div>
                    </div>
                    <div className="p-5 rounded-2xl bg-slate-800/50 border border-slate-800 flex flex-col gap-3">
                        <div className="flex items-center justify-between">
                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Node Memory</p>
                            <span className="text-xs font-mono text-purple-400">2.4GB</span>
                        </div>
                        <div className="h-1 bg-slate-700 rounded-full overflow-hidden">
                            <div className="w-[30%] h-full bg-purple-400"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function ShieldAlert({ size, className }: { size: number, className: string }) {
    return <span className={className}>🛡️</span> // Simple placeholder as Lucide ShieldAlert might be named ShieldCheck in some versions or I can just use placeholder
}
