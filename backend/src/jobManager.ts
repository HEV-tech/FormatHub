import { EventEmitter } from 'events';
import { v4 as uuidv4 } from 'uuid';

export interface Job {
  id: string;
  fileId: string;
  operation: 'convert' | 'compress' | 'edit';
  targetFormat?: string;
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'canceled';
  progress: number;
  error?: string;
  startTime: Date;
  endTime?: Date;
  result?: any;
}

export class JobManager extends EventEmitter {
  private jobs: Map<string, Job> = new Map();
  private queue: string[] = [];
  private maxConcurrent = 3;
  private processing = 0;

  createJob(fileId: string, operation: Job['operation'], options?: any): string {
    const jobId = uuidv4();
    const job: Job = {
      id: jobId,
      fileId,
      operation,
      status: 'pending',
      progress: 0,
      startTime: new Date(),
      targetFormat: options?.targetFormat,
    };

    this.jobs.set(jobId, job);
    this.queue.push(jobId);
    this.processQueue();

    return jobId;
  }

  private async processQueue() {
    while (this.queue.length > 0 && this.processing < this.maxConcurrent) {
      const jobId = this.queue.shift();
      if (jobId) {
        this.processing++;
        await this.processJob(jobId);
        this.processing--;
        this.processQueue();
      }
    }
  }

  private async processJob(jobId: string) {
    const job = this.jobs.get(jobId);
    if (!job) return;

    job.status = 'processing';
    this.emit('job:start', job);

    try {
      // Simulate processing with progress updates
      for (let i = 0; i <= 100; i += 10) {
        job.progress = i;
        this.emit('job:progress', job);
        await new Promise((resolve) => setTimeout(resolve, 100));
      }

      job.status = 'completed';
      job.endTime = new Date();
      this.emit('job:complete', job);
    } catch (error) {
      job.status = 'failed';
      job.error = error instanceof Error ? error.message : 'Unknown error';
      job.endTime = new Date();
      this.emit('job:error', job);
    }
  }

  getJob(jobId: string): Job | undefined {
    return this.jobs.get(jobId);
  }

  cancelJob(jobId: string): boolean {
    const job = this.jobs.get(jobId);
    if (job) {
      job.status = 'canceled';
      this.queue = this.queue.filter((id) => id !== jobId);
      this.emit('job:cancel', job);
      return true;
    }
    return false;
  }

  getAllJobs(): Job[] {
    return Array.from(this.jobs.values());
  }

  clearCompletedJobs() {
    for (const [jobId, job] of this.jobs) {
      if (job.status === 'completed' || job.status === 'failed') {
        this.jobs.delete(jobId);
      }
    }
  }
}

export const jobManager = new JobManager();
