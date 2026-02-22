
import requests
from pprint import pprint

def getServiceToken(username, password):
        
    grant_type = "password"
    client_id = "backend"
    client_secret = "concord"


    url = "http://auth:8080/realms/concord/protocol/openid-connect/token"
    
    r = requests.post(url, data={
        'grant_type': grant_type,
        'client_id': client_id,
        'client_secret': client_secret,
        'username': username,
        'password': password
    }, headers={
        "Content-Type": "application/x-www-form-urlencoded"
    })

    return r.json()['access_token']



class Bot:

    def __init__(self, username, password):
        self.username = username
        self.password = password
        self.token = getServiceToken(self.username, self.password)
        self.headers = {
            "Authorization": "Bearer " + self.token
        }

    def getAll(self, type):
        url = f"http://localhost/api/admin/{type}"
        return requests.get(url, headers={
            "Authorization": "Bearer " + self.token
        })
    
    def create(self, type, name):
        url = f"http://localhost/api/{type}/create"
        return requests.post(url, headers={
            "Authorization": "Bearer " + self.token,
        }, json={
            "name": name
        })
    
    def get(self, type):
        url = f"http://localhost/api/{type}/get"
        return requests.get(url, headers={
            "Authorization": "Bearer " + self.token
        })
    
    def createChannel(self, name, serverId, friendId=None):
        url = f"http://localhost/api/channels/create"
        return requests.post(url, headers=self.headers, json={
            "name": name,
            "friendId": friendId,
            "serverId": serverId
        })
    
    def getServers(self, id=None, name=None):
        url = f"http://localhost/api/servers/get"
        params = {}
        if name:
            params["name"] = name
        if id:
            params["id"] = id
        return requests.get(url, headers=self.headers, params=params)
  
    def createServer(self, name):
        if not name:
            return []
        url = f"http://localhost/api/servers/create"
        return requests.post(url, headers=self.headers, json={
            "name": name
        })
    
    def joinServer(self, id):
        if not id:
            return []
        url = f"http://localhost/api/servers/{id}/join"
        return requests.get(url, headers=self.headers)
    
    def getChannels(self, id=None, name=None):
        url = f"http://localhost/api/channels/get"
        params = {}
        if name:
            params["name"] = name
        if id:
            params["id"] = id

        return requests.get(url, headers=self.headers, params=params)
    
    def messageCreate(self, channelId, text):
        url = f"http://localhost/api/messages/create"
        return requests.post(url, headers=self.headers, json={
            "channelId": channelId,
            "text": text
        })





x = Bot("meg", "meg")

p = [
    # "servers",
    "channels",
    # "messages",
    # "requests",
    # "users"
]

for i in p:
    print(i + ": ", x.getAll(i).json())

x.joinServer("cmluz8dnu0000q2o9udhc2z4b")
# pprint(x.messageCreate("cmlv0ax5r0000deo9wlp454qv", "hello how are you?").json())