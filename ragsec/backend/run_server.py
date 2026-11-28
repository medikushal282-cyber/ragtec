import sys
import traceback
import uvicorn

if __name__ == "__main__":
    print("[RUNNER] Starting FastAPI Uvicorn on 127.0.0.1:8000...")
    sys.stdout.flush()
    try:
        uvicorn.run("app:app", app_dir=r"C:\Projects\RAGTEC\ragsec\backend", host="127.0.0.1", port=8000, log_level="info")
    except Exception as e:
        print("[RUNNER EXCEPTION]", e)
        traceback.print_exc()
    except BaseException as be:
        print("[RUNNER BASE EXCEPTION]", type(be), be)
    finally:
        print("[RUNNER] Exited.")
