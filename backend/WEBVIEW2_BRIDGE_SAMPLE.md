# WebView2 Bridge Sample

Frontend da dung cac message sau:

## App -> Host

- `bridge.handshake`
- `telemetry.getSnapshot`
- `process.control`
- `auth.login`
- `auth.register`
- `auth.logout`

## Host -> App events

- `bridge.ready`
- `telemetry.snapshot`
- `process.statusChanged`

## WebView2 request envelope

```json
{
  "requestId": "bridge-request-1",
  "type": "auth.login",
  "payload": {
    "email": "operator@factory.local",
    "password": "123456"
  }
}
```

## WebView2 response envelope

```json
{
  "requestId": "bridge-request-1",
  "success": true,
  "data": {
    "accessToken": "jwt-token",
    "user": {
      "id": "operator-01",
      "name": "Khanh Quynh",
      "email": "operator@factory.local"
    }
  },
  "error": null
}
```

## Host event push

```json
{
  "type": "telemetry.snapshot",
  "payload": {
    "machineStates": [],
    "productionStats": [],
    "alarmTrend": [],
    "systemInfo": [],
    "processStatus": "playing",
    "updatedAt": "2026-03-24T10:00:00.000Z"
  }
}
```

## C# host skeleton

```csharp
using System.Text.Json;
using Microsoft.Web.WebView2.Core;

public sealed class WebViewBridgeHost
{
    private readonly CoreWebView2 _webView;

    public WebViewBridgeHost(CoreWebView2 webView)
    {
        _webView = webView;
        _webView.WebMessageReceived += HandleMessageAsync;
    }

    private async void HandleMessageAsync(object? sender, CoreWebView2WebMessageReceivedEventArgs e)
    {
        var message = JsonSerializer.Deserialize<BridgeRequest>(e.WebMessageAsJson);
        if (message is null) return;

        switch (message.Type)
        {
            case "bridge.handshake":
                await ReplyAsync(message.RequestId, new
                {
                    mode = "webview2",
                    connectedAt = DateTimeOffset.UtcNow
                });
                PushEvent("bridge.ready", new
                {
                    mode = "webview2",
                    connectedAt = DateTimeOffset.UtcNow
                });
                break;

            case "auth.login":
                await ReplyAsync(message.RequestId, new
                {
                    accessToken = "jwt-token",
                    user = new
                    {
                        id = "operator-01",
                        name = "Operator 01",
                        email = "operator@factory.local"
                    }
                });
                break;

            case "process.control":
                PushEvent("process.statusChanged", new
                {
                    status = "playing",
                    updatedAt = DateTimeOffset.UtcNow
                });
                break;
        }
    }

    public void PushEvent(string type, object payload)
    {
        var envelope = JsonSerializer.Serialize(new { type, payload });
        _webView.PostWebMessageAsJson(envelope);
    }

    private Task ReplyAsync(string requestId, object data)
    {
        var response = JsonSerializer.Serialize(new
        {
            requestId,
            success = true,
            data,
            error = (string?)null
        });

        _webView.PostWebMessageAsJson(response);
        return Task.CompletedTask;
    }

    private sealed record BridgeRequest(string RequestId, string Type, JsonElement Payload);
}
```
